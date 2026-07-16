import { body } from "express-validator";

export const createTaskValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Task title is required"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Task description is required"),

  body("assignedTo")
    .notEmpty()
    .withMessage("Assigned employee is required"),

  body("priority")
    .isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium, or High"),

  body("status")
    .optional()
    .isIn(["Pending", "In Progress", "Completed"])
    .withMessage("Invalid task status"),
];