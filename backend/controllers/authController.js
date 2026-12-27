import jwt from "jsonwebtoken";

import { comparePassword, hashPassword } from "../helpers/authHelper.js";
import User from "../models/userModel.js";

const REQUIRED_FIELDS = ["name", "email", "password", "phone", "address"];
const EMAIL_TAKEN = {
  success: false,
  message: "Already registered, please log in",
};

export const registerController = async (req, res) => {
  const body = req.body ?? {};
  const missing = REQUIRED_FIELDS.filter(
    (field) => typeof body[field] !== "string" || !body[field].trim(),
  );
  if (missing.length) {
    return res
      .status(400)
      .json({ success: false, message: `Required: ${missing.join(", ")}` });
  }

  const { name, email, password, phone, address } = body;
  if (await User.exists({ email })) {
    return res.status(409).json(EMAIL_TAKEN);
  }

  try {
    const user = await User.create({
      name,
      email,
      phone,
      address,
      password: await hashPassword(password),
    });
    res
      .status(201)
      .json({ success: true, message: "Registered successfully", user });
  } catch (error) {
    // 11000: someone else signed up with this email at the same time
    if (error.code !== 11000) throw error;
    res.status(409).json(EMAIL_TAKEN);
  }
};

export const loginController = async (req, res) => {
  const { email, password } = req.body ?? {};
  const user =
    typeof email === "string" && typeof password === "string"
      ? await User.findOne({ email })
      : null;

  if (!user || !(await comparePassword(password, user.password))) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid email or password" });
  }

  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res.json({ success: true, message: "Logged in successfully", user, token });
};

// Example of a route that only admins can reach
export const testController = (req, res) => {
  res.json({ success: true, message: "You are signed in as an admin" });
};
