import { UserDatabase } from "../../models/Authentications/user.model.js";

export const getMe = async (req, res) => {
  try {
    const user = await UserDatabase.findById(req.user.id).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "ইউজার পাওয়া যায়নি।" });
    }
    return res.status(200).json({ success: true, user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "সার্ভার এরর।" });
  }
};
