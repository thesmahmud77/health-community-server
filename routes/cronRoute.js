import { Router } from "express";
import { runMedicineReminders } from "../controller/cron/medicineReminder.controller.js";

const cronRoute = Router();

cronRoute.post("/medicine-reminders", async (req, res) => {
  const secret = req.headers["x-cron-secret"];
  if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  try {
    const result = await runMedicineReminders();
    return res.status(200).json({ success: true, ...result });
  } catch (err) {
    console.error("Medicine reminder cron error:", err);
    return res.status(500).json({ success: false, message: "Cron failed" });
  }
});

export default cronRoute;
