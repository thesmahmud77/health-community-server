import prescriptionDatabase from "../../models/medicine/medicine.modal.js";

export const getPrescriptions = async (req, res) => {
  try {
    const list = await prescriptionDatabase.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: list });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
