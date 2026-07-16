import Attendance from "../models/Attendance.js";

// Admin marks attendance
export const markAttendance = async (req, res) => {
  try {
    // Start of today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Start of tomorrow
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    // Check if attendance is already marked today
    const existingAttendance = await Attendance.findOne({
      employee: req.body.employee,
      date: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    if (existingAttendance) {
      return res.status(400).json({
        message: "Attendance already marked for today",
      });
    }

    // Create attendance if not already marked
    const attendance = await Attendance.create(req.body);

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// View all attendance
export const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find().populate(
      "employee",
      "name employeeId department designation"
    );

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAttendanceReport = async (req, res) => {
  try {
    const employeeId = req.user.id;

    const totalRecords = await Attendance.countDocuments({
      employee: employeeId,
    });

    const present = await Attendance.countDocuments({
      employee: employeeId,
      status: "Present",
    });

    const absent = await Attendance.countDocuments({
      employee: employeeId,
      status: "Absent",
    });

    const attendancePercentage =
      totalRecords === 0
        ? 0
        : ((present / totalRecords) * 100).toFixed(2);

    res.status(200).json({
      totalRecords,
      present,
      absent,
      attendancePercentage: `${attendancePercentage}%`,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Get Logged-in Employee Attendance
export const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      employee: req.user.id,
    }).populate(
      "employee",
      "name employeeId department designation"
    );

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Employee/Admin updates attendance
export const updateAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete attendance
export const deleteAttendance = async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Attendance deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};