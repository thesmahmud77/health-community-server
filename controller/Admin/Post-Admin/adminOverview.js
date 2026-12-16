import postDatabase from "../../../models/post-actions/post.modal.js";

export const adminOverview = async (req, res) => {
  try {
    const [totalPost, publicPost, privatePost, approvedPost, pendingPost] =
      await Promise.all([
        postDatabase.countDocuments(),
        postDatabase.countDocuments({ visibility: "public" }),
        postDatabase.countDocuments({ visibility: "private" }),
        postDatabase.countDocuments({ status: "approved" }),
        postDatabase.countDocuments({ status: "pending" }),
      ]);

    res.status(200).json({
      success: true,
      totalPost,
      publicPost,
      privatePost,
      approvedPost,
      pendingPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Admin overview data load করা যায়নি",
      error: error.message,
    });
  }
};
