import mongoose from "mongoose";
import postDatabase from "../../../../models/post-actions/post.modal.js";
import { createNotification } from "../../../../utils/createNotification.js";

const buildPostFilter = (id) =>
  mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { PostId: id };

const statusLabelMap = {
  approved: "অনুমোদিত (Approved)",
  rejected: "বাতিল (Rejected)",
  pending: "অপেক্ষমাণ (Pending)",
};

export const pendingPost = async (req, res) => {
  try {
    const pendingPostArray = await postDatabase
      .find({ status: "pending" })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: pendingPostArray.length,
      pendingPostArray,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Admin pending data load করা যায়নি",
      error: error.message,
    });
  }
};

export const postStatusUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const allowedStatuses = ["pending", "approved", "rejected"];
    const nextStatus = allowedStatuses.includes(req.body?.status)
      ? req.body.status
      : "approved";

    const updatedPost = await postDatabase.findOneAndUpdate(
      buildPostFilter(id),
      { $set: { status: nextStatus } },
      { new: true, runValidators: true },
    );

    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: "পোস্টটি খুঁজে পাওয়া যায়নি",
      });
    }

    // পোস্টের লেখককে নোটিফিকেশন পাঠানো
    const actorId = req.user?._id || req.user?.id || null;
    if (
      updatedPost.authorId &&
      String(updatedPost.authorId) !== String(actorId)
    ) {
      try {
        const statusLabel = statusLabelMap[nextStatus] || nextStatus;
        await createNotification({
          actionUser: actorId,
          receivedUser: updatedPost.authorId,
          action: "POST_UPDATED",
          text: `অ্যাডমিন আপনার "${updatedPost.title || "Untitled"}" পোস্টের স্ট্যাটাস ${statusLabel} করেছেন।`,
          link: `/post/${updatedPost._id}`,
        });
      } catch (notifyErr) {
        console.error("Post update notification error:", notifyErr.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Post Status Update Successfully",
      updatedPost,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Admin Post Update করা যায়নি",
      error: error.message,
    });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Target User ID:", id);

    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid User ID.",
      });
    }

    // Find user
    const user = await userDatabase.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Prevent admin access removal
    if (user.role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access cannot be removed.",
      });
    }

    // Update role
    user.role = "none";

    await user.save();

    return res.status(200).json({
      success: true,
      message: "User access removed successfully.",
      user,
    });
  } catch (error) {
    console.error("Remove Access Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove user access.",
      error: error.message,
    });
  }
};
