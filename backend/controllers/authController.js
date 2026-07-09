const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");

const userModel = require("../models/userModel");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/jwtHelper");
const { successResponse, errorResponse } = require("../utils/responseHelper");
const cookieOptions = require("../utils/cookieHelper");

//REGISTER
const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return errorResponse(res, 409, "User already exist");
    }

    const user = new userModel({
      name,
      email,
      password,
    });
    await user.save();

    return successResponse(res, 201, "User Register Successfully", {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Register API", error.message);
  }
};

//LOGIN
const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return errorResponse(res, 404, "Invalid Email Or Password");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return errorResponse(res, 400, "Invalid Credentials");
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("refreshToken", refreshToken, cookieOptions);

    return successResponse(res, 200, "Login Successfully", {
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Login API", error.message);
  }
};

//REFRESH TOKEN
const refreshTokenController = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      return errorResponse(res, 401, "Refresh token not found");
    }

    const decode = JWT.verify(token, process.env.REFRESH_TOKEN_SECRET);
    const user = await userModel.findById(decode.id);

    if (!user || user.refreshToken !== token) {
      return errorResponse(res, 401, "Invalid refresh token");
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("refreshToken", refreshToken, cookieOptions);

    return successResponse(res, 200, "Token refreshed successfully", {
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
    return errorResponse(res, 401, "Invalid refresh token", error.message);
  }
};

//LOGOUT
const logoutController = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (token) {
      const user = await userModel.findOne({ refreshToken: token });
      if (user) {
        user.refreshToken = "";
        await user.save();
      }
    }

    res.clearCookie("refreshToken", cookieOptions);

    return successResponse(res, 200, "Logout Successfully");
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Logout API", error.message);
  }
};

//GET CURRENT USER
const getCurrentUserController = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password -refreshToken");

    if (!user) {
      return errorResponse(res, 404, "User not found");
    }

    return successResponse(res, 200, "Current User", { user });
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Current User API", error.message);
  }
};

module.exports = {
  registerController,
  loginController,
  refreshTokenController,
  logoutController,
  getCurrentUserController,
};
