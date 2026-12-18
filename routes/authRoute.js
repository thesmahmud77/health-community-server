import { Router } from "express";
import { registerUser } from "../controller/Authentications/register.controller.js";
import { otpVerify } from "../controller/otp-controller/otp-Verify.js";
import { loginUser } from "../controller/Authentications/login.controller.js";
import { logoutUser } from "../controller/Authentications/logout.controller.js";
import { getMe } from "../controller/Authentications/getMe.controller.js";

const authRoute = Router();

authRoute.post("/register", registerUser);
authRoute.get("/otp-verify", otpVerify);
authRoute.get("/login", loginUser);
authRoute.post("/logout", logoutUser);
authRoute.get("/me", getMe);

export default authRoute;
