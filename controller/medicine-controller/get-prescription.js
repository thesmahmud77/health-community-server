import prescriptionDatabase from "../../models/medicine/medicine.modal.js";

export const getPrescriptions = async (req, res) => {
  try {
    const list = await prescriptionDatabase
      .find({ authorId: req.user._id })
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: list });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "তালিকা আনা যায়নি" });
  }
};

export const deletePrescription = async (req, res) => {
  try {
    const deleted = await prescriptionDatabase.findOneAndDelete({
      _id: req.params.id,
      authorId: req.user._id,
    });
    if (!deleted) {
      return res.status(404).json({ success: false, message: "পাওয়া যায়নি" });
    }
    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "মুছে ফেলা যায়নি" });
  }
};

export const createPrescription = async (req, res) => {
  try {
    const newItem = await prescriptionDatabase.create({
      ...req.body,
      authorId: req.user._id,
      authorName: req.user.name,
      authorEmail: req.user.email,
    });
    res.status(201).json({ success: true, data: newItem });
  } catch (error) {
    console.error("createPrescription error:", error);
    res.status(500).json({ success: false, message: "ওষুধ যোগ করা যায়নি" });
  }
};
