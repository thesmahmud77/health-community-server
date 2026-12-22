import { Router } from "express";
import { getSingleData } from "../controller/post-api/get-single-data.js";
import { createPost } from "../controller/post-api/post-post.js";
import { createCategories } from "../controller/categories-controller/createCategories.js";
import { getAllCategories } from "../controller/categories-controller/getAllCategories.js";
import { getPostApi } from "../controller/post-api/get-post.js";
import { createTest } from "../controller/test-controller/createTest.js";
import { getAllTests } from "../controller/test-controller/getAllTestsApi.js";
import { getSingleTestById } from "../controller/test-controller/getSingleTestById.js";
import { createPrescription } from "../controller/medicine-controller/create-prescription.js";
import { getPrescriptions } from "../controller/medicine-controller/get-prescription.js";
import { requireAuth } from "../Middleware/auth.middleware.js";

const route = Router();

// POST Route API
route.post("/create-post", requireAuth, createPost);
route.get("/posts", requireAuth, getPostApi);
route.get("/post/:id", requireAuth, getSingleData);

// Categories Route API
route.post("/category", requireAuth, createCategories);
route.get("/category", requireAuth, getAllCategories);

route.post("/create-test", requireAuth, createTest);
route.get("/test", requireAuth, getAllTests);
route.get("/test/:id", requireAuth, getSingleTestById);

route.post("/prescription", requireAuth, createPrescription);
route.get("/prescription", requireAuth, getPrescriptions);

export default route;
