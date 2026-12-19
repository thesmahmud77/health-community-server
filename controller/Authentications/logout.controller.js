import { clearTokenCookie } from "../../utils/token.helper.js";

export const logoutUser = (req, res) => {
  try {
    clearTokenCookie(res);
    return res.status(200).json({ success: true, message: "লগআউট সফল হয়েছে।" });
  } catch (error) {
    console.error("Logout error:", error);
    if (!res.headersSent) {
      return res.status(500).json({ success: false, message: "সার্ভার এরর।" });
    }
  }
};
