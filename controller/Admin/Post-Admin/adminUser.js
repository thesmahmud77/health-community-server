import userDatabase from "../../../models/Admin/Admin-User-Modal/adminUserModal.js";

export const allUser = async (req, res) => {
  try {
    const users = await userDatabase.find().sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "সব ইউজার লোড করা যায়নি",
      error: error.message,
    });
  }
};
