import { Router } from "express";
import { registerUser } from "../controller/Authentications/register.controller.js";
import { otpVerify } from "../controller/otp-controller/otp-Verify.js";

const authRoute = Router();

authRoute.post("/register", registerUser);
authRoute.get("/otp-verify", otpVerify);

export default authRoute;
