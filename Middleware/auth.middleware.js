import { UserDatabase } from "../models/Authentications/user.model.js";
import { verifyToken } from "../utils/token.helper.js";

export const requireAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    // console.log("Token পেয়েছি:", Boolean(token));
    // console.log(token);
    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized. Please login." });
    }

    const user = await UserDatabase.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({
        message: "OTP verification required before accessing this route.",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Authentication check failed." });
  }
};
