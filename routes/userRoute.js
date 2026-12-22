import { Router } from "express";
import { getSingleData } from "../controller/post-api/get-single-data.js";
import { createPost } from "../controller/post-api/post-post.js";
import { createCategories } from "../controller/categories-controller/createCategories.js";
import { getAllCategories } from "../controller/categories-controller/getAllCategories.js";
import { getPostApi, getMyPosts } from "../controller/post-api/get-post.js";
import { createTest } from "../controller/test-controller/createTest.js";
import { getAllTests } from "../controller/test-controller/getAllTestsApi.js";
import { getSingleTestById } from "../controller/test-controller/getSingleTestById.js";
import {
  getPrescriptions,
  deletePrescription,
  createPrescription,
} from "../controller/medicine-controller/get-prescription.js";
import { requireAuth } from "../Middleware/auth.middleware.js";
import {
  addPostComment,
  togglePostReaction,
} from "../controller/post-api/Post-Reactions/postReactionComment.controller.js";
import { deletePost } from "../controller/post-api/delete.post.js";
import { dpChecking } from "../controller/dpChecking/dpCh.js";

const route = Router();

// POST Route API
route.post("/create-post", requireAuth, createPost);
route.get("/posts", getPostApi);
route.get("/post/:id", requireAuth, getSingleData);
route.delete("/post/:id", requireAuth, deletePost);
route.get("/my-posts", requireAuth, getMyPosts);
route.post("/posts/:postId/reaction", requireAuth, togglePostReaction);
route.post("/posts/:postId/comment", requireAuth, addPostComment);

// Categories Route API
route.post("/category", requireAuth, createCategories);
route.get("/category", requireAuth, getAllCategories);

route.post("/create-test", requireAuth, createTest);
route.get("/test", requireAuth, getAllTests);
route.get("/test/:id", requireAuth, getSingleTestById);

route.post("/prescription", requireAuth, createPrescription);
route.get("/prescription", requireAuth, getPrescriptions);
route.delete("/prescription/:id", requireAuth, deletePrescription);
route.get("/mahmud", dpChecking);

export default route;
