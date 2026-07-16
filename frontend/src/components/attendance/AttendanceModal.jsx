import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  createAttendance,
  updateAttendance,
} from "../../api/attendanceApi";

import { getEmployeeList } from "../../api/employeeApi";

function AttendanceModal({
  attendance = null,
  onClose,
  onAttendanceAdded,
}) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    employee: attendance?.employee?._id || "",
    status: attendance?.status || "Present",
    checkIn: attendance?.checkIn || "",
    checkOut: attendance?.checkOut || "",
    date: attendance?.date
      ? attendance.date.substring(0, 10)
      : new Date().toISOString().substring(0, 10),
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await getEmployeeList();
      setEmployees(data.employees || data.data || data);
    } catch (error) {
      toast.error("Failed to load employees");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (attendance) {
        await updateAttendance(attendance._id, formData);
        toast.success("Attendance updated successfully");
      } else {
        await createAttendance(formData);
        toast.success("Attendance marked successfully");
      }

      onAttendanceAdded();
      onClose();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl w-full max-w-xl p-8">

        <h2 className="text-2xl font-bold mb-6">
          {attendance ? "Edit Attendance" : "Mark Attendance"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <select
            name="employee"
            value={formData.employee}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          >
            <option value="">
              Select Employee
            </option>

            {employees.map((emp) => (
              <option
                key={emp._id}
                value={emp._id}
              >
                {emp.name} ({emp.employeeId})
              </option>
            ))}

          </select>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="Present">
              Present
            </option>

            <option value="Absent">
              Absent
            </option>
          </select>

          <div className="grid grid-cols-2 gap-4">

            <input
              type="time"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              type="time"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

          </div>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <div className="flex justify-end gap-3 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white"
            >
              {loading
                ? attendance
                  ? "Updating..."
                  : "Saving..."
                : attendance
                ? "Update Attendance"
                : "Mark Attendance"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AttendanceModal;