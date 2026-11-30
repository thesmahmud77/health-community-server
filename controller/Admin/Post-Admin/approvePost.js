import approvePostDatabase from "../../../models/notifications/approvePostDatabase.js";
import postDatabase from "../../../models/post-actions/post.modal.js";

export const approvePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!id) {
      return res.status(400).json({ success: false, message: "Id Not found" });
    }

    if (role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: "Unauthorise Access" });
    }

    const updatedPost = await postDatabase.findByIdAndUpdate(
      id,
      { status: "approved" },
      { returnDocument: "after" },
    );

    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    await approvePostDatabase.create({
      postId: id,
      postHeading: updatedPost.title || updatedPost.name || "Post",
      postImage: updatedPost.image || "",
      status: "approved",
    });

    return res.status(200).json({
      success: true,
      message: "Post Approved and Notification Send",
      post: updatedPost,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: error.message, error });
  }
};
