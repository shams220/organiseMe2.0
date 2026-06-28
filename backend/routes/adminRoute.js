const express = require("express");
const {
  getUsersController,
  getAllTasksController,
  deleteUserController,
  deleteAdminTaskController,
  adminStatsController,
} = require("../controllers/adminController");
const authMiddleware = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/authorizeMiddleware");

const router = express.Router();

router.use(authMiddleware, authorize("admin"));

router.get("/stats", adminStatsController);

router.get("/users", getUsersController);

router.get("/tasks", getAllTasksController);

router.delete("/users/:id", deleteUserController);

router.delete("/tasks/:id", deleteAdminTaskController);

module.exports = router;
