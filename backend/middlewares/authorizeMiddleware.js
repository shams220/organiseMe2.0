const { errorResponse } = require("../utils/responseHelper");

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return errorResponse(res, 403, "Access Denied");
    }

    next();
  };
};

module.exports = authorize;
