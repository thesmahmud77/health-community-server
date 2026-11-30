import mongoose from "mongoose";

const approvePostModal = mongoose.Schema(
  {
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
    status: {
      type: String,
      default: "approved",
    },
  },
  { timestamps: true },
);

const approvePostDatabase = mongoose.model(
  "approvedPostNotification",
  approvePostModal,
);

export default approvePostDatabase;
