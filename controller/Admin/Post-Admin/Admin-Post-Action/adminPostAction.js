import mongoose from "mongoose";
import postDatabase from "../../../../models/post-actions/post.modal.js";

const buildPostFilter = (id) =>
  mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { PostId: id };

export const pendingPost = async (req, res) => {
  try {
    const pendingPostArray = await postDatabase
      .find({ status: "pending" })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: pendingPostArray.length,
      pendingPostArray,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Admin pending data load করা যায়নি",
      error: error.message,
    });
  }
};

export const postStatusUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const allowedStatuses = ["pending", "approved", "rejected"];
    const nextStatus = allowedStatuses.includes(req.body?.status)
      ? req.body.status
      : "approved";

    const updatedPost = await postDatabase.findOneAndUpdate(
      buildPostFilter(id),
      { $set: { status: nextStatus } },
      { new: true, runValidators: true },
    );

    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: "পোস্টটি খুঁজে পাওয়া যায়নি",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Post Status Update Successfully",
      updatedPost,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Admin Post Update করা যায়নি",
      error: error.message,
    });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPost = await postDatabase.findOneAndDelete(
      buildPostFilter(id),
    );

    if (!deletedPost) {
      return res.status(404).json({
        success: false,
        message: "পোস্টটি খুঁজে পাওয়া যায়নি",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Post Delete Successfully",
      deletedPost,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Admin Post Delete করা যায়নি",
      error: error.message,
    });
  }
};
