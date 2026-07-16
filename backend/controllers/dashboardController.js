import User from "../models/User.js";
import Task from "../models/Task.js";
import Attendance from "../models/Attendance.js";

export const getDashboard = async (req, res) => {
  try {
    const totalEmployees = await User.countDocuments();

    const totalTasks = await Task.countDocuments();

    const completedTasks = await Task.countDocuments({
      status: "Completed",
    });

    const pendingTasks = await Task.countDocuments({
      status: "Pending",
    });

    const presentToday = await Attendance.countDocuments({
      status: "Present",
    });

    const absentToday = await Attendance.countDocuments({
      status: "Absent",
    });

    res.status(200).json({
      totalEmployees,
      totalTasks,
      completedTasks,
      pendingTasks,
      presentToday,
      absentToday,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};