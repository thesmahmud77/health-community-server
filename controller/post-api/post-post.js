import { UserDatabase } from "../../models/Authentications/user.model.js";
import categoriesDatabase from "../../models/categories/categories.modal.js";
import postDatabase from "../../models/post-actions/post.modal.js";
import { createNotification } from "../../utils/createNotification.js";

export const createPost = async (req, res) => {
  try {
    const { PostId, visibility, postType, category, title, body, image } =
      req.body;

    const categoryDoc = category
      ? await categoriesDatabase.findOne({ category }).lean()
      : null;

    let status = categoryDoc?.approval === "Yes" ? "approved" : "pending";

    if (status === "pending" && title?.trim()) {
      const headingMatching = await postDatabase.exists({
        title: title.trim(),
        category,
        status: "approved",
      });

      if (headingMatching) status = "approved";
    }

    const createdPost = await postDatabase.create({
      PostId,
      visibility,
      postType,
      category,
      title,
      body,
      image,
      status,
      authorId: req.user._id,
      authorName: req.user.name,
      authorEmail: req.user.email,
    });

    // Pending post হলে সব Admin-কে নোটিফিকেশন পাঠানো
    if (status === "pending") {
      try {
        const admins = await UserDatabase.find({ role: /^admin$/i })
          .select("_id")
          .lean();

        await Promise.all(
          admins.map((admin) =>
            createNotification({
              actionUser: req.user._id,
              receivedUser: admin._id,
              action: "POST_PENDING",
              text: `${req.user.name || "একজন সদস্য"} "${title || "Untitled"}" নামের একটি পেন্ডিং পোস্ট তৈরি করেছেন।`,
              link: "/admin/all-post",
            }),
          ),
        );
      } catch (notifyErr) {
        console.error("Pending post notification error:", notifyErr.message);
      }
    }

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
