import prescriptionDatabase from "../../models/medicine/medicine.modal.js";
import { NotificationDatabase } from "../../models/notifications/notification.model.js";

const TIME_ZONE = "Asia/Dhaka";

const getDhakaNowParts = () => {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return {
    dateKey: `${map.year}-${map.month}-${map.day}`,
    minutesOfDay: Number(map.hour) * 60 + Number(map.minute),
  };
};

const toDateKey = (value, fallbackDateKey) => {
  if (!value) return null;
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    return value.trim();
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return fallbackDateKey;
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
};

const parseHHMMToMinutes = (hhmm) => {
  const match = /^(\d{2}):(\d{2})$/.exec(String(hhmm || "").trim());
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
};

export const runMedicineReminders = async () => {
  const { dateKey, minutesOfDay } = getDhakaNowParts();

  const prescriptions = await prescriptionDatabase
    .find({
      reminderEnabled: { $ne: false },
      times: { $exists: true, $ne: [] },
    })
    .lean();

  let createdCount = 0;

  for (const rx of prescriptions) {
    const startKey = toDateKey(rx.fromDate, dateKey);
    const endKey = toDateKey(rx.endDate, dateKey);

    if (startKey && dateKey < startKey) continue;
    if (endKey && dateKey > endKey) continue;

    const userId = rx.authorId || rx.userId;
    if (!userId) continue;

    const times = Array.isArray(rx.times) ? rx.times : [];

    for (const timeStr of times) {
      const doseMinutes = parseHHMMToMinutes(timeStr);
      if (doseMinutes === null) continue;

      const reminderMinutes = (doseMinutes - 15 + 1440) % 1440;
      if (reminderMinutes !== minutesOfDay) continue;

      const dedupeKey = `MED:${rx._id}:${dateKey}:${timeStr}`;

      try {
        await NotificationDatabase.create({
          actionUser: null,
          receivedUser: userId,
          action: "MEDICINE_REMINDER",
          text: `১৫ মিনিট পর (${timeStr}) "${rx.medicineName || "ওষুধ"}" খাওয়ার সময়।`,
          link: "/prescriptions",
          dedupeKey,
        });
        createdCount += 1;
      } catch (err) {
        if (err?.code !== 11000) {
          throw err;
        }
      }
    }
  }

  return { dateKey, createdCount };
};
