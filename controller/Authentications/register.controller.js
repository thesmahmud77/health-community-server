import bcrypt from "bcryptjs";
import { UserDatabase } from "../../models/Authentications/user.model.js";
import { OtpSend } from "../otp-controller/otp-send.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, avatar } = req.body;
    console.log(name, email, password);

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: "সব তথ্য দিন।" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const exists = await UserDatabase.findOne({ email: normalizedEmail });

    if (exists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserDatabase.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      avatar: avatar || "",
      isEmailVerified: false,
    });

    await OtpSend(normalizedEmail, user.name);

    return res.status(201).json({
      message: "Registered. Please verify the OTP sent to your email.",
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(400).send(err);
    console.error(err);
  }
};
