import { UserDatabase } from "../../models/Authentications/user.model.js";
import { OtpSend } from "../otp-controller/otp-send.js";

export const resendOtp = async (req, res) => {
  try {
    const normalizedEmail = req.body?.email?.trim().toLowerCase();

    if (!normalizedEmail) {
      return res.status(400).json({ message: "ইমেইল দিন।" });
    }

    const user = await UserDatabase.findOne({ email: normalizedEmail });

    if (!user) {
      return res
        .status(404)
        .json({ message: "ইউজার পাওয়া যায়নি। আবার রেজিস্ট্রেশন করুন।" });
    }

    await OtpSend(normalizedEmail, user.name);

    return res.status(200).json({ message: "আবার ইমেইলে OTP পাঠানো হয়েছে।" });
  } catch (err) {
    console.error("resendOtp error:", err);
    return res.status(500).json({ message: "OTP পাঠানো ব্যর্থ হয়েছে।" });
  }
};
