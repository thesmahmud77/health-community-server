import prescriptionDatabase from "../../models/medicine/medicine.modal.js";

const INTERVAL_HOURS_MAP = {
  "6h": 6,
  "8h": 8,
  "12h": 12,
  "24h": 24,
};

const pad2 = (n) => String(n).padStart(2, "0");

const buildScheduleTimes = (firstTime, eatingHour) => {
  if (!firstTime || !/^\d{2}:\d{2}$/.test(firstTime)) return [];
  const stepHours = INTERVAL_HOURS_MAP[eatingHour] || 24;
  const [startH, startM] = firstTime.split(":").map(Number);

  if (
    Number.isNaN(startH) ||
    Number.isNaN(startM) ||
    startH < 0 ||
    startH > 23 ||
    startM < 0 ||
    startM > 59
  ) {
    return [];
  }

  const count = Math.max(1, Math.floor(24 / stepHours));
  const times = [];

  for (let i = 0; i < count; i++) {
    const totalMinutes = (startH * 60 + startM + i * stepHours * 60) % 1440;
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    times.push(`${pad2(h)}:${pad2(m)}`);
  }

  return times;
};

export const createPrescription = async (req, res) => {
  try {
    const {
      authorId,
      authorName,
      authorEmail,
      medicineName,
      firstTime,
      eatingHour = "24h",
      times,
      fromDate,
      endDate,
      doctorName,
      treatmentInstitute,
      exerciseRecommended = false,
      exerciseDetails = "",
      specialDietRecommended = false,
      specialDietDetails = "",
    } = req.body;

    const normalizedEatingHour = INTERVAL_HOURS_MAP[eatingHour]
      ? eatingHour
      : "24h";

    const computedTimes = buildScheduleTimes(firstTime, normalizedEatingHour);
    const finalTimes =
      computedTimes.length > 0
        ? computedTimes
        : Array.isArray(times)
          ? times
          : [];

    const payload = {
      authorId: req.user?._id || authorId,
      authorName: req.user?.name || authorName,
      authorEmail: req.user?.email || authorEmail,
      medicineName: medicineName?.trim(),
      firstTime,
      eatingHour: normalizedEatingHour,
      times: finalTimes,
      fromDate,
      endDate,
      doctorName: doctorName?.trim(),
      treatmentInstitute: treatmentInstitute?.trim(),
      exerciseRecommended: Boolean(exerciseRecommended),
      exerciseDetails: exerciseRecommended ? exerciseDetails : "",
      specialDietRecommended: Boolean(specialDietRecommended),
      specialDietDetails: specialDietRecommended ? specialDietDetails : "",
      isActive: true,
    };

    const newItem = await prescriptionDatabase.create(payload);
    return res.status(201).json({ success: true, data: newItem });
  } catch (error) {
    console.error("createPrescription error:", error);
    return res
      .status(500)
      .json({ success: false, message: error.message || "Failed to create" });
  }
};
