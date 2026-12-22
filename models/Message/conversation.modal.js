import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserDatabase",
        required: true,
      },
    ],
  },
  { timestamps: true },
);

export const conversationDatabase = mongoose.model(
  "Conversation",
  conversationSchema,
);
