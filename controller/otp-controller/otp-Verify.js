import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import otpDatabase from "../../models/OTP/otp.modals.js";
import { UserDatabase } from "../../models/Authentications/user.model.js";

export const otpVerify = async (req, res) => {
  try {
    const { email, inputOtp } = req.body;

    if (!email || !inputOtp) {
      return res.status(400).json({
        success: false,
        message: "ইমেইল এবং ওটিপি দিন।",
      });
    }
    const record = await otpDatabase.findOne({ email });
    if (!record) {
      return res.status(400).json({
        success: false,
        message: "ওটিপি পাওয়া যায়নি, আবার চেষ্টা করুন।",
      });
    }

    // মেয়াদ চেক
    if (record.expiresAt < new Date()) {
      await otpDatabase.deleteOne({ email });
      return res.status(400).json({
        success: false,
        message: "ওটিপির মেয়াদ শেষ, নতুন ওটিপি নিন।",
      });
    }

    const isMatch = await bcrypt.compare(String(inputOtp), record.otp);
    if (!isMatch) {
      await otpDatabase.updateOne({ email }, { $inc: { attempts: 1 } });
      return res.status(400).json({
        success: false,
        message: "ওটিপি সঠিক নয়।",
      });
    }

    // ইউজার ভেরিফাই করা
    const user = await UserDatabase.findOneAndUpdate(
      { email },
      { $set: { isEmailVerified: true } },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "ইউজার পাওয়া যায়নি।",
      });
    }

    // ব্যবহৃত OTP ডিলিট
    await otpDatabase.deleteOne({ email });

    // JWT তৈরি
    const token = jwt.sign(
      { id: String(user._id), role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    // কুকি সেট (response পাঠানোর আগে)
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "OTP Verified",
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ success: false, message: "সার্ভার এরর।" });
  }
};
