export const adminVerify = (req, res, next) => {
  const userRole = req.user?.role;
  console.log("User : ", userRole);
  if (userRole !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin only.",
    });
  }
  next();
};
