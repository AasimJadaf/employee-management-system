import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getDashboard } from "../controllers/dashboardController.js";

const router = express.Router();



/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Get dashboard statistics
 *     description: Returns employee, task and attendance analytics.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *
 *     responses:
 *       200:
 *         description: Dashboard data fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               totalEmployees: 4
 *               totalTasks: 1
 *               completedTasks: 1
 *               pendingTasks: 0
 *               presentToday: 4
 *               absentToday: 0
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

router.get("/", authMiddleware, getDashboard);

export default router;