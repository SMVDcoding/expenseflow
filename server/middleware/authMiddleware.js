import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function protect(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  const deny = () =>
    res.status(401).json({ success: false, message: "Not authorized" });

  if (scheme !== "Bearer" || !token) return deny();

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return deny();
  }

  const user = await User.findById(payload.id);
  if (!user || payload.version !== user.tokenVersion) return deny();

  req.user = user;
  next();
}
