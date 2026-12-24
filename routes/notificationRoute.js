import { Router } from "express";
import {
  markAllRead,
  getNotifications,
} from "../controller/notification-controller/notification.controller.js";
import { requireAuth } from "../Middleware/auth.middleware.js";

const notificationRoute = Router();

notificationRoute.get("/", requireAuth, getNotifications);
notificationRoute.patch("/read-all", requireAuth, markAllRead);

export default notificationRoute;
