import categoriesDatabase from "../../models/categories/categories.modal.js";
import postDatabase from "../../models/post-actions/post.modal.js";

export const createPost = async (req, res) => {
  try {
    const { PostId, visibility, postType, category, title, body, image } =
      req.body;

    const categoryDoc = category
      ? await categoriesDatabase.findOne({ category }).lean()
      : null;

    const status = categoryDoc?.approval === "Yes" ? "approved" : "pending";

    const createdPost = await postDatabase.create({
      PostId,
      visibility,
      postType,
      category,
      title,
      body,
      image,
      status,
      authorId: req.user._id, // টোকেন থেকে
      authorName: req.user.name,
      authorEmail: req.user.email,
    });

    return res.status(201).json({
      success: true,
      exists: Boolean(categoryDoc),
      postType,
      matchedPostType: categoryDoc,
      message: "পোস্ট সফলভাবে তৈরি হয়েছে",
      data: createdPost,
    });
  } catch (error) {
    console.error("createPost error:", error);
    return res.status(400).json({
      success: false,
      message: "পোস্ট তৈরি করতে সমস্যা হয়েছে",
      error: error.message,
    });
  }
};
