
const errorHandler = (err, req, res, next) => {
  console.error("Server Error:", err.message);

  // Invalid JSON request body
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body.",
    });
  }

  // Mongoose validation errors
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map(
      (error) => error.message
    );

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  // Invalid MongoDB ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid resource identifier or data format.",
    });
  }

  // Unexpected server or database errors
  return res.status(500).json({
    success: false,
    message: "Internal Server Error. Please try again later.",
  });
};

module.exports = errorHandler;
