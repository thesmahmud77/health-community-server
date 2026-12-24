import mongoose from "mongoose";
import postDatabase from "../../models/post-actions/post.modal.js";
import { createNotification } from "../../utils/createNotification.js";

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { PostId: id }] }
      : { PostId: id };

    const post = await postDatabase.findOne(query);

    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post Not Found" });
    }

    const actorId = req.user?._id || req.user?.id;
    const isAdmin = req.user?.role?.toLowerCase() === "admin";
    const isOwner = String(post.authorId) === String(actorId);

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    await post.deleteOne();

    // Admin অন্য কারও পোস্ট ডিলিট করলে লেখককে নোটিফিকেশন পাঠানো
    if (isAdmin && !isOwner && post.authorId) {
      try {
        await createNotification({
          actionUser: actorId,
          receivedUser: post.authorId,
          action: "POST_DELETED",
          text: `অ্যাডমিন আপনার "${post.title || "Untitled"}" পোস্টটি ডিলিট করেছেন।`,
          link: "/profile",
        });
      } catch (notifyErr) {
        console.error("Delete post notification error:", notifyErr.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Post deleted successfully",
      data: post,
    });
  } catch (error) {
    console.error("Delete Post Error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
