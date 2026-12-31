import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { createToken } from "../utils/token.js";

const fail = (res, message, status = 400) =>
  res.status(status).json({ success: false, message });

export const register = async (req, res) => {
  const { name, email, password } = req.body ?? {};

  if (
    [name, email, password].some(
      (value) => typeof value !== "string" || !value.trim()
    )
  ) {
    return fail(res, "Name, email and password are required");
  }
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return fail(res, "Password must be 8 to 72 characters");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });

  res
    .status(201)
    .json({ success: true, data: { user, token: createToken(user) } });
};

export const login = async (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    return fail(res, "Email and password are required");
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select(
    "+passwordHash"
  );

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return fail(res, "Invalid email or password", 401);
  }

  res.json({ success: true, data: { user, token: createToken(user) } });
};

export const getMe = (req, res) => {
  res.json({ success: true, data: { user: req.user } });
};

const passwordMatches = (user, password) =>
  typeof password === "string" && bcrypt.compare(password, user.passwordHash);

export const updateProfile = async (req, res) => {
  const { name, email, currentPassword } = req.body ?? {};
  if (typeof name !== "string" || typeof email !== "string") {
    return fail(res, "Name and email are required");
  }

  const user = await User.findById(req.user._id).select("+passwordHash");
  const newEmail = email.trim().toLowerCase();

  if (
    newEmail !== user.email &&
    !(await passwordMatches(user, currentPassword))
  ) {
    return fail(res, "Enter your current password to change your email");
  }

  user.name = name;
  user.email = newEmail;
  await user.save();
  res.json({ success: true, data: { user } });
};

export const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body ?? {};
  const user = await User.findById(req.user._id).select("+passwordHash");

  if (!(await passwordMatches(user, currentPassword))) {
    return fail(res, "Current password is incorrect");
  }
  if (
    typeof newPassword !== "string" ||
    newPassword.length < 8 ||
    Buffer.byteLength(newPassword) > 72
  ) {
    return fail(res, "New password must be 8 to 72 characters");
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.tokenVersion += 1;
  await user.save();
  res.json({ success: true, data: { token: createToken(user) } });
};
