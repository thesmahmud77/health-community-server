import { Router } from "express";
import { getSingleData } from "../controller/post-api/get-single-data.js";
import { OtpGet } from "../controller/otp-controller/otp-get.js";
import { OtpSend } from "../controller/otp-controller/otp-send.js";
import { createPost } from "../controller/post-api/post-post.js";
import { createCategories } from "../controller/categories-controller/createCategories.js";
import { getAllCategories } from "../controller/categories-controller/getAllCategories.js";
import {
  getClientNotifications,
  markNotificationAsRead,
} from "../controller/notification-controller/notification.controller.js";
import { getPostApi } from "../controller/post-api/get-post.js";
import { createTest } from "../controller/test-controller/createTest.js";
import { getAllTests } from "../controller/test-controller/getAllTestsApi.js";
import { getSingleTestById } from "../controller/test-controller/getSingleTestById.js";
import { createPrescription } from "../controller/medicine-controller/create-prescription.js";
import { getPrescriptions } from "../controller/medicine-controller/get-prescription.js";
import { adminVerify } from "../Middleware/Admin/adminVerify.js";
import { getPendingPost } from "../controller/Admin/Post-Admin/getPendingPost.js";
import { deletePost } from "../controller/Admin/Post-Admin/deletePost.js";
import { approvePost } from "../controller/Admin/Post-Admin/approvePost.js";

const route = Router();

// OTP Routes API
route.post("/otp-send", OtpSend);
route.get("/get-otp", OtpGet);

// POST Route API
route.post("/create-post", createPost);
route.get("/posts", getPostApi);
route.get("/post/:id", getSingleData);

// Categories Route API
route.post("/category", createCategories);
route.get("/category", getAllCategories);

// Client notification routes
route.get("/notifications", getClientNotifications);
route.patch("/notifications/:id/read", markNotificationAsRead);

route.post("/create-test", createTest);
route.get("/test", getAllTests);
route.get("/test/:id", getSingleTestById);

route.post("/prescription", createPrescription);
route.get("/prescription", getPrescriptions);

// Admin routes
route.get("/pending-post", adminVerify, getPendingPost);
route.delete("/delete-post/:id", deletePost);
route.patch("/approve-post/:id", approvePost);

export default route;
