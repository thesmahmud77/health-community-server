import prescriptionDatabase from "../../models/medicine/medicine.modal.js";

export const createPrescription = async (req, res) => {
  try {
    const newItem = await prescriptionDatabase.create(req.body);
    res.status(201).json({ success: true, data: newItem });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error });
  }
};
