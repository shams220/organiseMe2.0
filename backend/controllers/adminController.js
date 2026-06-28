const userModel = require("../models/userModel");
const taskModel = require("../models/taskModel");
const { successResponse, errorResponse } = require("../utils/responseHelper");

//GET USERS
const getUsersController = async (req, res) => {
  try {
    const users = await userModel.find().select("-password -refreshToken").sort({ createdAt: -1 });
    return successResponse(res, 200, "Users", users);
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Get Users API", error.message);
  }
};

//GET ALL TASKS
const getAllTasksController = async (req, res) => {
  try {
    const tasks = await taskModel.find().populate("createdBy", "name email role").sort({ createdAt: -1 });
    return successResponse(res, 200, "All Tasks", tasks);
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Get All Tasks API", error.message);
  }
};

//DELETE USER
const deleteUserController = async (req, res) => {
  try {
    const user = await userModel.findByIdAndDelete(req.params.id);

    if (!user) {
      return errorResponse(res, 404, "User not found");
    }

    await taskModel.deleteMany({ createdBy: req.params.id });

    return successResponse(res, 200, "User Deleted Successfully");
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Delete User API", error.message);
  }
};

//DELETE TASK
const deleteAdminTaskController = async (req, res) => {
  try {
    const task = await taskModel.findByIdAndDelete(req.params.id);

    if (!task) {
      return errorResponse(res, 404, "Task not found");
    }

    return successResponse(res, 200, "Task Deleted Successfully");
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Delete Task API", error.message);
  }
};

//ADMIN STATS
const adminStatsController = async (req, res) => {
  try {
    const totalUsers = await userModel.countDocuments();
    const totalTasks = await taskModel.countDocuments();
    const completedTasks = await taskModel.countDocuments({ status: "Completed" });
    const pendingTasks = await taskModel.countDocuments({ status: "Pending" });
    const adminUsers = await userModel.countDocuments({ role: "admin" });

    return successResponse(res, 200, "Admin Stats", {
      totalUsers,
      totalTasks,
      completedTasks,
      pendingTasks,
      adminUsers,
    });
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Admin Stats API", error.message);
  }
};

module.exports = {
  getUsersController,
  getAllTasksController,
  deleteUserController,
  deleteAdminTaskController,
  adminStatsController,
};
