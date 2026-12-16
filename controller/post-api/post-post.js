import categoriesDatabase from "../../models/categories/categories.modal.js";
import postDatabase from "../../models/post-actions/post.modal.js";

export const createPost = async (req, res) => {
  try {
    const { postType, category } = req.body;

    const categoryDoc = category
      ? await categoriesDatabase.findOne({ category }).lean()
      : null;

    const isAvailable = Boolean(categoryDoc);
    const status = categoryDoc?.approval === "Yes" ? "approved" : "pending";

    const createdPost = await postDatabase.create({
      ...req.body,
      status,
    });

    return res.status(201).json({
      success: true,
      exists: isAvailable,
      postType,
      matchedPostType: categoryDoc,
      message: "পোস্ট সফলভাবে তৈরি হয়েছে",
      data: createdPost,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "চেক করতে সমস্যা হয়েছে",
      error: error.message,
    });
  }
};
