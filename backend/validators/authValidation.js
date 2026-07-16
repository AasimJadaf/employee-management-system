import { body } from "express-validator";

export const registerValidation = [
  body("employeeId")
    .notEmpty()
    .withMessage("Employee ID is required"),

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required"),

  body("email")
    .isEmail()
    .withMessage("Please enter a valid email"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  body("department")
    .notEmpty()
    .withMessage("Department is required"),

  body("designation")
    .notEmpty()
    .withMessage("Designation is required"),
];

export const loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Please enter a valid email"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];