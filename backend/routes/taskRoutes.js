import express from "express";
import adminMiddleware from "../middleware/adminMiddleware.js";
import { createTaskValidation } from "../validators/taskValidation.js";
import validationMiddleware from "../middleware/validationMiddleware.js";

import {
  createTask,
  getTasks,
  getMyTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * /api/tasks:
 *   post:
 *     summary: Create a new task
 *    
 *    
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *              $ref: '#/components/schemas/Task'
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: string
 *               dueDate:
 *                 type: string
 *               assignedTo:
 *                 type: string
 *     responses:
 *       201:
 *         description: Task created
 *         content:

         application/json:

            example:

               success: true

               message: Task created successfully

               data:

                  title: Develop Login Module

                  priority: High

                  status: Pending
 *       403:
 *         description:  Admin can create a new task and assign it to an employee.
 */

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createTaskValidation,
  validationMiddleware,
  createTask
);

/**
 * @swagger
 * /api/tasks/my:
 *   get:
 *     summary: Get logged in employee tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Employee task list
 */

router.get(
  "/my",
  authMiddleware,
  getMyTasks
);


/**
 * @swagger
 * /api/tasks:
 *   get:
 *     summary: Get all tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 */

router.get("/", authMiddleware, getTasks);

/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     summary: Update a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task updated
 */

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateTask
);


/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 */

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteTask
);

export default router;