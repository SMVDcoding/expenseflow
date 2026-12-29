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
    .json({ success: true, data: { user, token: createToken(user.id) } });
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

  res.json({ success: true, data: { user, token: createToken(user.id) } });
};

export const getMe = (req, res) => {
  res.json({ success: true, data: { user: req.user } });
};
