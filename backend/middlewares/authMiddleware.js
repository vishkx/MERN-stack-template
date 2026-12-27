import jwt from "jsonwebtoken";

import User from "../models/userModel.js";

// Requires a valid token in the Authorization header, with or without "Bearer "
export const requireSignIn = (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  next();
};

// Use after requireSignIn
export const isAdmin = async (req, res, next) => {
  const user = await User.findById(req.user._id);
  if (user?.role !== 1) {
    return res.status(403).json({ success: false, message: "Admins only" });
  }
  next();
};
