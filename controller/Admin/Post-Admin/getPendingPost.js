import postDatabase from "../../../models/post-actions/post.modal.js";

export const getPendingPost = async (req, res) => {
  try {
    const post = await postDatabase
      .find({ status: "pending" })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Api Successfully Found Pending post",
      post,
    });
  } catch (error) {
    res
      .status(400)
      .json({ success: false, message: "pending Post not forund", error });
  }
};
