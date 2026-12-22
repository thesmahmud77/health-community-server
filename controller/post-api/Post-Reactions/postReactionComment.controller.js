import postDatabase from "../../../models/post-actions/post.modal.js";

const getUserId = (req) => String(req.user?._id || req.user?.id || "");

export const togglePostReaction = async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { postId } = req.params;
    const type = req.body?.type || "like";
    const allowedTypes = ["like", "dislike", "care", "helpful"];

    if (!allowedTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reaction type",
      });
    }

    const post = await postDatabase.findById(postId);
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }

    const existingIndex = post.reactions.findIndex(
      (r) => String(r.userId) === userId,
    );

    let action = "added";

    if (existingIndex > -1) {
      const existing = post.reactions[existingIndex];
      if (existing.type === type) {
        // একই রিঅ্যাকশনে আবার ক্লিক করলে রিমুভ (toggle off)
        post.reactions.splice(existingIndex, 1);
        action = "removed";
      } else {
        // অন্য রিঅ্যাকশনে সুইচ করলে আপডেট
        post.reactions[existingIndex].type = type;
        post.reactions[existingIndex].reactedAt = new Date();
        action = "updated";
      }
    } else {
      post.reactions.push({
        userId,
        type,
        reactedAt: new Date(),
      });
      action = "added";
    }

    await post.save();

    const likeCount = post.reactions.filter((r) => r.type === "like").length;
    const isLikedByMe = post.reactions.some(
      (r) => String(r.userId) === userId && r.type === "like",
    );

    return res.status(200).json({
      success: true,
      action,
      reactions: post.reactions,
      likeCount,
      isLikedByMe,
    });
  } catch (error) {
    console.error("togglePostReaction error:", error);
    return res.status(500).json({
      success: false,
      message: "রিঅ্যাকশন আপডেট করতে সমস্যা হয়েছে",
      error: error.message,
    });
  }
};

// POST /api/posts/:postId/comment
// Body: { comment: string }
export const addPostComment = async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { postId } = req.params;
    const commentText = req.body?.comment?.trim();

    if (!commentText) {
      return res.status(400).json({
        success: false,
        message: "কমেন্ট খালি রাখা যাবে না",
      });
    }

    const post = await postDatabase.findById(postId);
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }

    const newComment = {
      userId,
      comment: commentText,
    };

    post.commentsCount.push(newComment);
    await post.save();

    return res.status(201).json({
      success: true,
      message: "কমেন্ট যুক্ত হয়েছে",
      comment: {
        ...newComment,
        authorName: req.user?.name || "User",
        createdAt: new Date().toISOString(),
      },
      commentsCount: post.commentsCount,
      totalComments: post.commentsCount.length,
    });
  } catch (error) {
    console.error("addPostComment error:", error);
    return res.status(500).json({
      success: false,
      message: "কমেন্ট যোগ করতে সমস্যা হয়েছে",
      error: error.message,
    });
  }
};
