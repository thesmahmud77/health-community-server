export const adminVerify = (req, res, next) => {
  const { role } = req.user?.role || req.body?.role || req.query?.role;

  if (!role || role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin only",
    });
  }
  console.log("Access Grentend");
  return next();
};
