import nodemailer from "nodemailer";
import crypto from "crypto";
import otpDatabase from "../../models/OTP/otp.modals.js";

export const OtpSend = async (req, res) => {
  try {
    const { email, name } = req.query;

    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: "ইমেইল পাওয়া যায়নি।" });
    }
    const otp = crypto.randomInt(100000, 1000000).toString();
    await otpDatabase.updateOne(
      { email },
      { $set: { email, name, otp, createdAt: new Date() } },
      { upsert: true },
    );

    console.log(`OTP Send to the Database for Email: ${email} and OTP ${otp}`);
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    const otpSending = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "🔐 Your Health Community Verification Code",
      html: `
           <div style="font-family: sans-serif; background: #f4f6f8; padding: 15px;">
  <div style="max-width: 380px; background: #fff; padding: 20px; border-radius: 8px; margin: 0 auto; text-align: center;">
    <h3 style="color: #059669; margin: 0 0 5px;">Health Community</h3>
    <p style="color: #6b7280; font-size: 12px; margin: 0 0 15px;">Account Verification</p>
    
    <p style="color: #374151; font-size: 14px; text-align: left; margin: 0 0 12px;">
      Hello <strong>${name}</strong>, use this OTP to complete your registration:
    </p>

    <div style="background: #ecfdf5; border: 1px dashed #10b981; border-radius: 6px; padding: 10px; margin: 15px 0;">
      <span style="font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #047857;">${otp}</span>
    </div>

    <p style="color: #ef4444; font-size: 12px; margin: 0 0 15px;">
      ⏱ Valid for <strong>5 minutes</strong>. Do not share.
    </p>

    <p style="color: #9ca3af; font-size: 11px; border-top: 1px solid #eee; padding-top: 10px; margin: 0;">
      Ignore if not requested. &mdash; <strong>Health Community Team</strong>
    </p>
  </div>
</div>

          `,
    };
    await transporter.sendMail(otpSending);

    res.status(200).json({ success: true, message: "ওটিপি পাঠানো হয়েছে।" });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ success: false, message: "সার্ভার এরর।" });
  }
};
