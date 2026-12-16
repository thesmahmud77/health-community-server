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

adminRoute.get("/overview", adminVerify, adminOverview);
adminRoute.get("/all-post", adminVerify, adminAllPosts);
adminRoute.get("/pending-post", adminVerify, pendingPost);
adminRoute.patch("/post-status/:id", adminVerify, postStatusUpdate);
adminRoute.delete("/delete-post/:id", adminVerify, deletePost);

// Admin All user

adminRoute.get("/all-user", allUser);

export default adminRoute;
