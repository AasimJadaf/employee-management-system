import express from "express";

import {
  markAttendance,
  getAttendance,
  getMyAttendance,
  getAttendanceReport,
  updateAttendance,
  deleteAttendance,
} from "../controllers/attendanceController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();


/**
 * @swagger
 * /api/attendance:
 *   post:
 *     summary: Mark employee attendance
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Attendance marked
 */

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  markAttendance
);

/**
 * @swagger
 * /api/attendance/my:
 *   get:
 *     summary: Get logged in employee attendance
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Employee attendance
 */

router.get(
  "/my",
  authMiddleware,
  getMyAttendance
);



/**
 * @swagger
 * /api/attendance/report:
 *   get:
 *     summary: Attendance analytics report
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Attendance report
 */
router.get(
  "/report",
  authMiddleware,
  getAttendanceReport
);

/**
 * @swagger
 * /api/attendance:
 *   get:
 *     summary: Get all attendance records
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Attendance list
 */

router.get("/", authMiddleware, getAttendance);

/**
 * @swagger
 * /api/attendance/{id}:
 *   put:
 *     summary: Update attendance
 *     tags: [Attendance]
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
 *         description: Attendance updated
 */

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateAttendance
);

/**
 * @swagger
 * /api/attendance/{id}:
 *   delete:
 *     summary: Delete attendance
 *     tags: [Attendance]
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
 *         description: Attendance deleted
 */

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteAttendance
);

export default router;