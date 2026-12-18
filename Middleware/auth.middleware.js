import { verifyToken } from "../utils/token.helper.js";
import { UserDatabase } from "../models/Authentications/user.model.js";

export const protect = async (req, res, next) => {
  const token = req.cookies?.token;
  const decoded = verifyToken(token);

  if (!decoded) {
    return res.status(401).json({ message: "Unauthorized. Please login." });
  }

  const user = await UserDatabase.findById(decoded.id).select("-password");
  if (!user) {
    return res.status(401).json({ message: "User not found." });
  }

  req.user = user;
  next();
};

export const requireVerifiedUser = (req, res, next) => {
  if (!req.user?.isEmailVerified) {
    return res.status(403).json({
      message: "OTP verification required before accessing this feature.",
    });
  }
  next();
};
