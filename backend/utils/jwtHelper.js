const JWT = require("jsonwebtoken");

const generateToken = (payload, secret, expiresIn) => {
  return JWT.sign(payload, secret, { expiresIn });
};

const generateAccessToken = (user) => {
  return generateToken(
    { id: user._id, role: user.role },
    process.env.ACCESS_TOKEN_SECRET,
    process.env.ACCESS_TOKEN_EXPIRES
  );
};

const generateRefreshToken = (user) => {
  return generateToken(
    { id: user._id, role: user.role },
    process.env.REFRESH_TOKEN_SECRET,
    process.env.REFRESH_TOKEN_EXPIRES
  );
};

module.exports = { generateAccessToken, generateRefreshToken };
