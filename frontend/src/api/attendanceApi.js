import api from "./axios";

// Get All Attendance
export const getAttendance = async () => {
  const response = await api.get("/attendance");
  return response.data;
};

// Get My Attendance
export const getMyAttendance = async () => {
  const response = await api.get("/attendance/my");
  return response.data;
};

// Create Attendance
export const createAttendance = async (data) => {
  const response = await api.post("/attendance", data);
  return response.data;
};

// Update Attendance
export const updateAttendance = async (id, data) => {
  const response = await api.put(`/attendance/${id}`, data);
  return response.data;
};

// Delete Attendance
export const deleteAttendance = async (id) => {
  const response = await api.delete(`/attendance/${id}`);
  return response.data;
};

// Attendance Report
export const getAttendanceReport = async () => {
  const response = await api.get("/attendance/report");
  return response.data;
};