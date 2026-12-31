import jwt from "jsonwebtoken";

export const createToken = (user) =>
  jwt.sign(
    { id: user.id, version: user.tokenVersion },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
