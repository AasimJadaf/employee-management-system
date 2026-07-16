import express from "express";
import { getAllEmployees,  
  getProfile,
  createEmployee,
  updateEmployee,
  deleteEmployee,
 } from "../controllers/employeeController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();



/**
 * @swagger
 * /api/employees/profile:
 *   get:
 *     summary: Get logged-in employee profile
 *     description: Returns the profile information of the currently authenticated employee.
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Employee profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Employee'
 *       401:
 *         description: Unauthorized - Invalid or missing JWT token
 *       500:
 *         description: Internal Server Error
 */
router.get(
  "/profile",
  authMiddleware,
  getProfile
);

/**
 * @swagger
 * /api/employees:
 *   get:
 *     summary: Get all employees
 *     description: Returns a paginated list of employees. Supports searching by employee name.
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search employee by name
 *
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of employees per page
 *
 *     responses:
 *       200:
 *         description: Employees fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               totalEmployees: 25
 *               currentPage: 1
 *               data:
 *                 - employeeId: EMP001
 *                   name: Aasim Jadaf
 *                   email: aasim@gmail.com
 *                   department: Development
 *                   designation: Backend Developer
 *                   role: admin
 *
 *       401:
 *         description: Unauthorized
 *
 *       403:
 *         description: Admin access required
 *
 *       500:
 *         description: Internal Server Error
 */

router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  getAllEmployees
);

// Create Employee (Admin)
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createEmployee
);

// Update Employee (Admin)
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateEmployee
);

// Delete Employee (Admin)
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteEmployee
);

export default router;