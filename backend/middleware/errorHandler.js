const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  res.status(err.status || 500).json({
    success: false,
    message: "Something went wrong. Please try again.",
  });
};

export default errorHandler;