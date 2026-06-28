const { body } = require("express-validator");

const taskValidator = [
  body("title").notEmpty().withMessage("Title is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("priority")
    .isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium or High"),
  body("status")
    .isIn(["Pending", "In Progress", "Completed"])
    .withMessage("Status must be Pending, In Progress or Completed"),
  body("category").notEmpty().withMessage("Category is required"),
  body("dueDate").isISO8601().withMessage("Please provide valid due date"),
];

module.exports = taskValidator;
