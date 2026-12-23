import bcrypt from "bcryptjs";
import { UserDatabase } from "../../models/Authentications/user.model.js";
import { OtpSend } from "../otp-controller/otp-send.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, avatar } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: "সব তথ্য দিন।" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    let user = await UserDatabase.findOne({ email: normalizedEmail });

    if (user?.isEmailVerified) {
      return res
        .status(400)
        .json({ message: "এই ইমেইলে আগেই অ্যাকাউন্ট আছে।" });
    }

    const data = {
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 10),
      avatar: avatar || "",
    };

    // আগের অসম্পূর্ণ রেজিস্ট্রেশন থাকলে আপডেট হবে
    if (user) {
      user.set(data);
      await user.save();
    } else {
      user = await UserDatabase.create(data);
    }

    await OtpSend(normalizedEmail, user.name);

    return res.status(201).json({ message: "আপনার ইমেইলে OTP পাঠানো হয়েছে।" });
  } catch (err) {
    console.error("registerUser error:", err);
    return res
      .status(500)
      .json({ message: "রেজিস্ট্রেশন বা OTP পাঠানো ব্যর্থ হয়েছে।" });
  }
};
