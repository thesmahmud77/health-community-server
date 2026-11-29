import mongoose from "mongoose";

const prescriptionSchema = new mongoose.Schema(
  {
    authorId: { type: String, default: "" },
    authorName: { type: String, required: true },
    authorEmail: { type: String, required: true },
    medicineName: { type: String, required: true },
    eatingHour: { type: String, enum: ["8h", "12h", "24h"], required: true },
    fromDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    doctorName: { type: String, required: true },
    treatmentInstitute: { type: String, required: true },
    exerciseRecommended: { type: Boolean, default: false },
    exerciseDetails: { type: String, default: "" },
    specialDietRecommended: { type: Boolean, default: false },
    specialDietDetails: { type: String, default: "" },
  },
  { timestamps: true },
);

const prescriptionDatabase = mongoose.model(
  "prescriptions",
  prescriptionSchema,
);

export default prescriptionDatabase;
