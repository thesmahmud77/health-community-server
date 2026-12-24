import dotenv from "dotenv";
import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";
import connectDB from "./config/database.js";
import route from "./routes/userRoute.js";
import adminRoute from "./routes/adminRoute.js";
import messageRoute from "./routes/messageRoute.js";
import authRoute from "./routes/authRoute.js";
import cookieParser from "cookie-parser";
import notificationRoute from "./routes/notificationRoute.js";
import cronRoute from "./routes/cronRoute.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: "https://health-community-nub.vercel.app",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

// HTTP server + Socket.io
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "https://health-community-nub.vercel.app",
    credentials: true,
  },
});

// Controller থেকে req.app.get("io") দিয়ে ব্যবহার করার জন্য
app.set("io", io);

function getRoomId(userA, userB) {
  return [String(userA), String(userB)].sort().join("_");
}

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("register_user", (userId) => {
    if (!userId) return;
    socket.join(`user:${userId}`);
  });

  socket.on("join_room", ({ myUserId, otherUserId }) => {
    if (!myUserId || !otherUserId) return;
    socket.join(getRoomId(myUserId, otherUserId));
  });

  socket.on("leave_room", ({ myUserId, otherUserId }) => {
    if (!myUserId || !otherUserId) return;
    socket.leave(getRoomId(myUserId, otherUserId));
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// Routes
app.use("/auth", authRoute);
app.use("/api", route);
app.use("/admin", adminRoute);
app.use("/api/message", messageRoute);
app.use("/api/notifications", notificationRoute);
app.use("/api/cron", cronRoute);

// DB কানেক্ট করে তারপর httpServer চালু করো
connectDB();

httpServer.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
