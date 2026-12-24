import { UserDatabase } from "../../models/Authentications/user.model.js";
import { conversationDatabase } from "../../models/Message/conversation.modal.js";
import { messageDatabase } from "../../models/Message/message.modal.js";
import mongoose from "mongoose";
import { createNotification } from "../../utils/createNotification.js";

// আইডি সঠিক কিনা এবং নিজের আইডি কিনা যাচাই
const checkOtherId = (myId, otherId) => {
  if (!mongoose.Types.ObjectId.isValid(otherId)) return "সঠিক ইউজার আইডি দিন";
  if (myId.equals(otherId)) return "নিজের সাথে চ্যাট করা যাবে না";
  return null;
};

// GET /conversations
export const getConversations = async (req, res) => {
  try {
    const conversations = await conversationDatabase
      .find({
        participants: req.user._id,
      })
      .populate("participants", "name avatar image")
      .sort({ updatedAt: -1 });

    return res.status(200).json({ success: true, conversations });
  } catch (error) {
    console.error("getConversations error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch conversations" });
  }
};

// GET /:otherUserId
export const getMessages = async (req, res) => {
  try {
    const userId = req.user._id;
    const { otherUserId } = req.params;

    const idError = checkOtherId(userId, otherUserId);
    if (idError) {
      return res.status(400).json({ success: false, message: idError });
    }

    const conversation = await conversationDatabase.findOne({
      participants: { $all: [userId, otherUserId] },
    });

    if (!conversation) {
      return res
        .status(200)
        .json({ success: true, conversationId: null, messages: [] });
    }

    const messages = await messageDatabase
      .find({
        conversationId: conversation._id,
      })
      .sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      conversationId: conversation._id,
      messages,
    });
  } catch (error) {
    console.error("getMessages error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch messages" });
  }
};

// POST /:receiverId
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.user._id;
    const { receiverId } = req.params;
    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";

    const idError = checkOtherId(senderId, receiverId);
    if (idError) {
      return res.status(400).json({ success: false, message: idError });
    }

    if (!text) {
      return res
        .status(400)
        .json({ success: false, message: "Message text is required" });
    }

    const receiverExists = await UserDatabase.exists({ _id: receiverId });
    if (!receiverExists) {
      return res
        .status(404)
        .json({ success: false, message: "Receiver not found" });
    }

    let conversation = await conversationDatabase.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = await conversationDatabase.create({
        participants: [senderId, receiverId],
      });
    }

    const message = await messageDatabase.create({
      conversationId: conversation._id,
      senderId,
      text,
    });

    conversation.updatedAt = new Date();
    await conversation.save();

    // রিসিভারকে নতুন মেসেজের নোটিফিকেশন পাঠানো
    try {
      const senderName = req.user?.name || "একজন সদস্য";
      const preview = text.length > 60 ? `${text.slice(0, 60)}...` : text;

      await createNotification({
        actionUser: senderId,
        receivedUser: receiverId,
        action: "NEW_MESSAGE",
        text: `${senderName} আপনাকে মেসেজ পাঠিয়েছেন: "${preview}"`,
        link: `/messages?userId=${senderId}`,
      });
    } catch (notifyErr) {
      console.error("Message notification error:", notifyErr.message);
    }

    return res.status(201).json({
      success: true,
      conversationId: conversation._id,
      message,
    });
  } catch (error) {
    console.error("sendMessage error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to send message" });
  }
};

export const getChatUsers = async (req, res) => {
  try {
    const users = await UserDatabase.find({
      _id: { $ne: req.user._id },
      isEmailVerified: true,
    }).select("name avatar image");
    res.json({ success: true, users });
  } catch (error) {
    console.error("getChatUsers error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch users" });
  }
};
