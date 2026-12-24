import { Router } from "express";
import {
  getChatUsers,
  getConversations,
  getMessages,
  sendMessage,
} from "../controller/Message/Message.Controller.js";
import { requireAuth } from "../Middleware/auth.middleware.js";
import { messageAllUser } from "../controller/Message/message.user.js";

const messageRoute = Router();

messageRoute.get("/conversations", requireAuth, getConversations);
messageRoute.get("/users", requireAuth, getChatUsers);
messageRoute.get("/message-user", requireAuth, messageAllUser);
messageRoute.get("/:otherUserId", requireAuth, getMessages);
messageRoute.post("/:receiverId", requireAuth, sendMessage);

export default messageRoute;
