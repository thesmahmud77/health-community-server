import { Router } from "express";
import { registerUser } from "../controller/Authentications/register.controller.js";
import { otpVerify } from "../controller/otp-controller/otp-Verify.js";
import { loginUser } from "../controller/Authentications/login.controller.js";
import { logoutUser } from "../controller/Authentications/logout.controller.js";
import { getMe } from "../controller/Authentications/getMe.controller.js";
import { requireAuth } from "../Middleware/auth.middleware.js";

const authRoute = Router();

authRoute.post("/register", registerUser);
authRoute.post("/otp-verify", otpVerify);
authRoute.post("/login", loginUser);
authRoute.post("/logout", requireAuth, logoutUser);
authRoute.get("/me", requireAuth, getMe);

export default authRoute;
