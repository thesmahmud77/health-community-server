import deletePostDatabase from "../../../models/notifications/deletePost.modal.js";
import postDatabase from "../../../models/post-actions/post.modal.js";

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { role, reason } = req.body;

    if (!id) {
      return res.status(400).json({ success: true, message: "Id Not found" });
    }

    if (!role) {
      return res
        .status(400)
        .json({ success: true, message: "Unauthorise Access" });
    }
    if (!reason) {
      return res
        .status(400)
        .json({ success: true, message: "reason Not found" });
    }

    const foundDeletePost = await postDatabase.findById(id);
    if (!foundDeletePost) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const deletePostInfo = await postDatabase.findByIdAndDelete(id);
    const createNotification = await deletePostDatabase.create({
      postId: id,
      postHeading: foundDeletePost.title || foundDeletePost.name || "Post",
      postImage: foundDeletePost.image || "",
      reason: reason,
    });
    console.log(id, role, reason);
    res
      .status(200)
      .json({ success: true, message: "Post Deleted and Notification Send" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message, error });
  }
};
