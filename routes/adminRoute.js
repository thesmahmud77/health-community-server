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

const adminRoute = Router();

adminRoute.get("/overview/:id", adminOverview);
adminRoute.get("/all-post", adminAllPosts);
adminRoute.get("/pending-post", pendingPost);
adminRoute.patch("/post-status/:id", postStatusUpdate);
adminRoute.patch("/remove-access/:id", deletePost);

// Admin All user
adminRoute.get("/all-user", allUser);

export default adminRoute;
