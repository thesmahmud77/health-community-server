import { NotificationDatabase } from "../models/notifications/notification.model.js";

export const createNotification = async ({
  actionUser = null,
  receivedUser, // একজনের আইডি অথবা আইডির array
  action,
  text,
  link = "",
}) => {
  try {
    const receivers = [receivedUser]
      .flat()
      .filter(Boolean)
      // নিজের কাজের নোটিফিকেশন নিজে পাবে না
      .filter((id) => String(id) !== String(actionUser));

    await NotificationDatabase.insertMany(
      receivers.map((id) => ({
        actionUser,
        receivedUser: id,
        action,
        text,
        link,
      })),
    );
  } catch (error) {
    console.error("createNotification error:", error);
  }
};
