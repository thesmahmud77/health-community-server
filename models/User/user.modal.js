import mongoose from "mongoose";

const userModal = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
  },
  {
    createdAt: true,
  },
);

const userDatabase = mongoose.model("/Better-Auth-CH-DB/user");
export default userDatabase;
