import mongoose from "mongoose";
import postDatabase from "../../models/post-actions/post.modal.js";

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

    const isAdmin = req.user?.role?.toLowerCase() === "admin";
    const isOwner =
      String(post.authorId) === String(req.user?._id || req.user?.id);

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    await post.deleteOne();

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
