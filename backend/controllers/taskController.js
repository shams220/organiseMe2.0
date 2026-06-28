const taskModel = require("../models/taskModel");
const { successResponse, errorResponse } = require("../utils/responseHelper");

const getSortOption = (sort) => {
  if (sort === "oldest") return { createdAt: 1 };
  if (sort === "dueDate") return { dueDate: 1 };
  if (sort === "alphabetical") return { title: 1 };
  return { createdAt: -1 };
};

const sortByPriority = (tasks) => {
  const priorityOrder = { High: 1, Medium: 2, Low: 3 };
  return tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
};

const buildTaskQuery = (req) => {
  const { search, status, priority, category } = req.query;
  const query = { createdBy: req.user.id };

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } },
    ];
  }

  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (category) query.category = { $regex: category, $options: "i" };

  return query;
};

//CREATE TASK
const createTaskController = async (req, res) => {
  try {
    const task = new taskModel({
      ...req.body,
      createdBy: req.user.id,
    });

    await task.save();

    return successResponse(res, 201, "Task Created Successfully", task);
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Create Task API", error.message);
  }
};

//GET TASKS
const getTasksController = async (req, res) => {
  try {
    const query = buildTaskQuery(req);
    const sortOption = getSortOption(req.query.sort);
    let tasks = await taskModel.find(query).sort(sortOption);

    if (req.query.sort === "priority") {
      tasks = sortByPriority(tasks);
    }

    return successResponse(res, 200, "Tasks", tasks);
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Get Tasks API", error.message);
  }
};

//GET SINGLE TASK
const getTaskController = async (req, res) => {
  try {
    const task = await taskModel.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!task) {
      return errorResponse(res, 404, "Task not found");
    }

    return successResponse(res, 200, "Task Details", task);
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Get Task API", error.message);
  }
};

//UPDATE TASK
const updateTaskController = async (req, res) => {
  try {
    const task = await taskModel.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      { $set: req.body },
      { new: true }
    );

    if (!task) {
      return errorResponse(res, 404, "Task not found");
    }

    return successResponse(res, 200, "Task Updated Successfully", task);
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Update Task API", error.message);
  }
};

//DELETE TASK
const deleteTaskController = async (req, res) => {
  try {
    const task = await taskModel.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!task) {
      return errorResponse(res, 404, "Task not found");
    }

    return successResponse(res, 200, "Task Deleted Successfully");
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Delete Task API", error.message);
  }
};

//DASHBOARD
const dashboardController = async (req, res) => {
  try {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    const query = { createdBy: req.user.id };
    const totalTasks = await taskModel.countDocuments(query);
    const completedTasks = await taskModel.countDocuments({
      ...query,
      status: "Completed",
    });
    const pendingTasks = await taskModel.countDocuments({
      ...query,
      status: "Pending",
    });
    const todaysTasks = await taskModel.find({
      ...query,
      dueDate: { $gte: start, $lt: end },
    });
    const upcomingTasks = await taskModel
      .find({
        ...query,
        dueDate: { $gte: end },
        status: { $ne: "Completed" },
      })
      .sort({ dueDate: 1 })
      .limit(5);
    const recentTasks = await taskModel.find(query).sort({ createdAt: -1 }).limit(5);

    return successResponse(res, 200, "Dashboard", {
      totalTasks,
      completedTasks,
      pendingTasks,
      todaysTasks,
      upcomingTasks,
      recentTasks,
    });
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, "Dashboard API", error.message);
  }
};

module.exports = {
  createTaskController,
  getTasksController,
  getTaskController,
  updateTaskController,
  deleteTaskController,
  dashboardController,
};
