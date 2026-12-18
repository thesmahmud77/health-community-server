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

const route = Router();

// POST Route API
route.post("/create-post", createPost);
route.get("/posts", getPostApi);
route.get("/post/:id", getSingleData);

// Categories Route API
route.post("/category", createCategories);
route.get("/category", getAllCategories);

route.post("/create-test", createTest);
route.get("/test", getAllTests);
route.get("/test/:id", getSingleTestById);

route.post("/prescription", createPrescription);
route.get("/prescription", getPrescriptions);

export default route;
