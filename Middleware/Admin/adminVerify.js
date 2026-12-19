import userDatabase from "../../models/Admin/Admin-User-Modal/adminUserModal.js";

export const adminVerify = async (req, res, next) => {
  try {
    // Get user ID from params
    const id = req.params?.id;
    console.log(_id);

    if (!_id) {
      return res.status(400).json({
        success: false,
        message: "User ID is required.",
      });
    }

    // Find user from database
    const user = await userDatabase.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Check user role
    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    console.log("Admin verified:", user._id);

    next();
  } catch (error) {
    console.error("Admin verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Verification failed.",
    });
  }
};
