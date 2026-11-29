import mongoose from "mongoose";

const deletePostModal = mongoose.Schema(
  {
    userId: {
      type: String,
      required: false,
    },
    postId: {
      type: String,
      required: true,
    },
    postHeading: {
      type: String,
      required: true,
    },
    postImage: {
      type: String,
      default: "",
    },
    reason: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const deletePostDatabase = mongoose.model(
  "deletedPostNotification",
  deletePostModal,
);

export default deletePostDatabase;
