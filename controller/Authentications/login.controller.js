import bcrypt from "bcryptjs";
import { UserDatabase } from "../../models/Authentications/user.model.js";
import { OtpSend } from "../otp-controller/otp-send.js";

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res
        .status(400)
        .json({ success: false, message: "ইমেইল ও পাসওয়ার্ড দিন।" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await UserDatabase.findOne({ email: normalizedEmail });

    // ইউজার না থাকলে বা পাসওয়ার্ড ভুল হলে একই মেসেজ (কোন তথ্য ভুল তা বোঝানো নিরাপদ নয়)
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "ইউজার পাওয়া যাই নি, দয়া করে রেজিস্ট্রার করুন",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "ইমেইল বা পাসওয়ার্ড সঠিক নয়।" });
    }

    // ইমেইল ভেরিফাই না থাকলে নতুন OTP পাঠাও
    if (!user.isEmailVerified) {
      await OtpSend(normalizedEmail, user.name);
      return res.status(403).json({
        success: false,
        needVerification: true,
        message: "ইমেইল ভেরিফাই করা হয়নি। নতুন OTP পাঠানো হয়েছে।",
        email: user.email,
      });
    }
    await OtpSend(normalizedEmail, user.name);

    return res.status(200).json({
      success: true,
      message: "লগইন সফল হয়েছে।",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "সার্ভার এরর।" });
  }
};
