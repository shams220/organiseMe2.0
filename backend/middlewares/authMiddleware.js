const JWT = require("jsonwebtoken");
const { errorResponse } = require("../utils/responseHelper");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse(res, 401, "Please provide Auth token");
    }

    const token = authHeader.split(" ")[1];
    const decode = JWT.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    console.log(error);
    return errorResponse(res, 401, "Un-Authorize user", error.message);
  }
};

module.exports = authMiddleware;
