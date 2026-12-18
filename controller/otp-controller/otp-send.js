import nodemailer from "nodemailer";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import otpDatabase from "../../models/OTP/otp.modals.js";

export const OtpSend = async (email, name) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const otp = crypto.randomInt(100000, 1000000).toString();
  console.log(`OTP Email: ${email} And OTP : ${otp}`);
  const hashedOtp = await bcrypt.hash(otp, 10);

  await otpDatabase.updateOne(
    { email },
    {
      $set: {
        email,
        name,
        otp: hashedOtp,
        attempts: 0,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      },
    },
    { upsert: true },
  );

  await transporter.sendMail({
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
  });
};
