import { UserDatabase } from "../../models/Authentications/user.model.js";

export const messageAllUser = async (req, res) => {
  try {
    const users = await UserDatabase.find({
      _id: { $ne: req.user._id }, // নিজেকে বাদ
      isEmailVerified: true,
    })
      .select("name avatar")
      .sort({ name: 1 })
      .lean();

    return res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    console.error("messageAllUser error:", error);
    return res
      .status(500)
      .json({ success: false, message: "সব ইউজার লোড করা যায়নি" });
  }
};
