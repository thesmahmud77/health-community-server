import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    actionUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    receivedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    action: {
      type: String,
      enum: [
        "POST_PENDING",
        "POST_UPDATED",
        "POST_DELETED",
        "NEW_MESSAGE",
        "MEDICINE_REMINDER",
      ],
      required: true,
    },
    text: { type: String, required: true },
    link: { type: String, default: "" }, // ক্লিক করলে কোথায় যাবে
    isRead: { type: Boolean, default: false },

    dedupeKey: { type: String, unique: true, sparse: true },
  },
  { timestamps: true },
);

export const NotificationDatabase = mongoose.model(
  "Notification",
  notificationSchema,
);
