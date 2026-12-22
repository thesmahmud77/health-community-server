import { Router } from "express";
import {
  getChatUsers,
  getConversations,
  getMessages,
  sendMessage,
} from "../controller/Message/Message.Controller.js";
import { requireAuth } from "../Middleware/auth.middleware.js";

const messageRoute = Router();

messageRoute.get("/conversations", requireAuth, getConversations);
messageRoute.get("/:otherUserId", requireAuth, getMessages);
messageRoute.post("/:receiverId", requireAuth, sendMessage);
messageRoute.get("/users", requireAuth, getChatUsers);

export default messageRoute;
