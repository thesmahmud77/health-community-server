import { Router } from "express";
import { adminOverview } from "../controller/Admin/Post-Admin/adminOverview.js";
import {
  deletePost,
  pendingPost,
  postStatusUpdate,
} from "../controller/Admin/Post-Admin/Admin-Post-Action/adminPostAction.js";
import { adminAllPosts } from "../controller/Admin/Post-Admin/Admin-Post-Action/adminAllPost.js";
import { allUser } from "../controller/Admin/Post-Admin/adminUser.js";
import { adminVerify } from "../Middleware/Admin/adminVerify.js";
import { requireAuth } from "../Middleware/auth.middleware.js";

const adminRoute = Router();

adminRoute.get("/overview/:id", requireAuth, adminVerify, adminOverview);
adminRoute.get("/all-post", requireAuth, adminVerify, adminAllPosts);
adminRoute.get("/pending-post", requireAuth, adminVerify, pendingPost);
adminRoute.patch(
  "/post-status/:id",
  requireAuth,
  adminVerify,
  postStatusUpdate,
);
adminRoute.patch("/remove-access/:id", requireAuth, adminVerify, deletePost);

// Admin All user
adminRoute.get("/all-user", requireAuth, adminVerify, allUser);

export default adminRoute;
