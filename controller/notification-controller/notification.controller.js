import { NotificationDatabase } from "../../models/notifications/notification.model.js";

export const getNotifications = async (req, res) => {
  try {
    const filter = { receivedUser: req.user._id };

    const [notifications, unreadCount] = await Promise.all([
      NotificationDatabase.find(filter)
        .sort({ createdAt: -1 })
        .limit(20)
        .lean(),
      NotificationDatabase.countDocuments({ ...filter, isRead: false }),
    ]);

    res.json({ success: true, notifications, unreadCount });
  } catch (error) {
    console.error("getNotifications error:", error);
    res.status(500).json({ success: false, message: "নোটিফিকেশন আনা যায়নি" });
  }
};

export const markAllRead = async (req, res) => {
  try {
    await NotificationDatabase.updateMany(
      { receivedUser: req.user._id, isRead: false },
      { isRead: true },
    );
    res.json({ success: true });
  } catch (error) {
    console.error("markAllRead error:", error);
    res.status(500).json({ success: false, message: "আপডেট করা যায়নি" });
  }
};
