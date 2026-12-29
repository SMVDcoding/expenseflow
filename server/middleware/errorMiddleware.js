export default function errorHandler(error, req, res, next) {
  let status = error.status || 500;
  let message = status < 500 ? error.message : "Something went wrong";

  if (error.name === "ValidationError") {
    status = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
  }
  if (error.name === "CastError") {
    status = 400;
    message = `Invalid value for ${error.path}`;
  }
  if (error.code === 11000) {
    status = 409;
    message = "That record already exists";
  }
  if (status === 500) console.error(error);

  res.status(status).json({ success: false, message });
}
