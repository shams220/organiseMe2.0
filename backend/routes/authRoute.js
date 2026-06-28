const express = require("express");
const {
  registerController,
  loginController,
  refreshTokenController,
  logoutController,
  getCurrentUserController,
} = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");
const validationMiddleware = require("../middlewares/validationMiddleware");
const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidator");

//router object
const router = express.Router();

//routes
router.post(
  "/register",
  registerValidator,
  validationMiddleware,
  registerController
);

router.post("/login", loginValidator, validationMiddleware, loginController);

router.post("/refresh-token", refreshTokenController);

router.post("/logout", logoutController);

router.get("/me", authMiddleware, getCurrentUserController);

//export
module.exports = router;
