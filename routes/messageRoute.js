import { Router } from "express";
import {
  getChatUsers,
  getMessages,
  sendMessage,
} from "../controller/Message/Message.Controller.js";

const messageRoute = Router();

messageRoute.get("/users/:userId", getChatUsers);
messageRoute.get("/:otherUserId", getMessages);
messageRoute.post("/", sendMessage);

export default messageRoute;
