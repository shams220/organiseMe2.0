const successResponse = (res, statusCode, message, data = null) => {
  return res.status(statusCode).send({
    success: true,
    message,
    data,
  });
};

const errorResponse = (res, statusCode, message, errors = null) => {
  return res.status(statusCode).send({
    success: false,
    message,
    errors,
  });
};

module.exports = { successResponse, errorResponse };
