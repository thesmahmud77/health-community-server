import { MessageDatabase } from "../../models/Message/message.modal.js";

// Helper: দুই ইউজারের আইডি দিয়ে একই roomId বানানো
function getRoomId(userA, userB) {
  return [String(userA), String(userB)].sort().join("_");
}

// ১. দুই ইউজারের সব মেসেজ লোড করা
export const getMessages = async (req, res) => {
  try {
    const myUserId = req.user?.id || req.query.myUserId; // Better Auth / session থাকলে req.user.id
    const { otherUserId } = req.params;

    if (!myUserId || !otherUserId) {
      return res
        .status(400)
        .json({ message: "myUserId and otherUserId are required" });
    }

    const messages = await MessageDatabase.find({
      $or: [
        { senderId: myUserId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: myUserId },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error("getMessages error:", error);
    res.status(500).json({ message: "Failed to load messages" });
  }
};

// ২. মেসেজ DB-তে সেভ করা + Socket.io দিয়ে রিয়েল-টাইম পাঠানো
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.user?.id || req.body.senderId;
    const { receiverId, text } = req.body;

    if (!senderId || !receiverId || !text?.trim()) {
      return res
        .status(400)
        .json({ message: "senderId, receiverId and text are required" });
    }

    // DB-তে সেভ
    const savedMessage = await MessageDatabase.create({
      senderId: String(senderId),
      receiverId: String(receiverId),
      text: text.trim(),
    });

    // Express app-এ রাখা io ইনস্ট্যান্স নিয়ে রুমে emit
    const io = req.app.get("io");
    if (io) {
      const roomId = getRoomId(senderId, receiverId);
      io.to(roomId).emit("receive_message", savedMessage);

      // ইনবক্স ব্যাজ/লিস্ট আপডেটের জন্য receiver-এর নিজস্ব রুমেও পাঠাতে পারো
      io.to(`user:${receiverId}`).emit(
        "new_message_notification",
        savedMessage,
      );
    }

    res.status(201).json(savedMessage);
  } catch (error) {
    console.error("sendMessage error:", error);
    res.status(500).json({ message: "Failed to send message" });
  }
};

// ৩. ইনবক্স: কার কার সাথে চ্যাট হয়েছে তার লিস্ট
export const getChatUsers = async (req, res) => {
  try {
    const myUserId = req.user?.id || req.params.userId;

    const messages = await Message.find({
      $or: [{ senderId: myUserId }, { receiverId: myUserId }],
    }).sort({ createdAt: -1 });

    const userIds = new Set();
    for (const msg of messages) {
      const otherId = msg.senderId === myUserId ? msg.receiverId : msg.senderId;
      userIds.add(otherId);
    }

    res.status(200).json({ users: Array.from(userIds) });
  } catch (error) {
    console.error("getChatUsers error:", error);
    res.status(500).json({ message: "Failed to load chat users" });
  }
};
