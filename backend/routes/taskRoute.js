const express = require("express");
const {
  createTaskController,
  getTasksController,
  getTaskController,
  updateTaskController,
  deleteTaskController,
  dashboardController,
} = require("../controllers/taskController");
const authMiddleware = require("../middlewares/authMiddleware");
const validationMiddleware = require("../middlewares/validationMiddleware");
const taskValidator = require("../validators/taskValidator");

const router = express.Router();

router.get("/dashboard", authMiddleware, dashboardController);

router.post("/", authMiddleware, taskValidator, validationMiddleware, createTaskController);

router.get("/", authMiddleware, getTasksController);

router.get("/:id", authMiddleware, getTaskController);

router.put("/:id", authMiddleware, taskValidator, validationMiddleware, updateTaskController);

router.delete("/:id", authMiddleware, deleteTaskController);

module.exports = router;
