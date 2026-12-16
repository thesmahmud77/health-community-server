import postDatabase from "../../../../models/post-actions/post.modal.js";

export const adminAllPosts = async (req, res) => {
  try {
    const posts = await postDatabase.find().sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      count: posts.length,
      posts,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "সব পোস্ট লোড করা যায়নি",
      error: error.message,
    });
  }
};
