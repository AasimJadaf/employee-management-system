import { useState } from "react";
import { createEmployee, updateEmployee } from "../../api/employeeApi";
import { toast } from "react-toastify";

function EmployeeModal({
    employee = null,
    onClose,
    onEmployeeAdded,
  }) {
    const [formData, setFormData] = useState({
        employeeId: employee?.employeeId || "",
        name: employee?.name || "",
        email: employee?.email || "",
        password: "",
        department: employee?.department || "",
        designation: employee?.designation || "",
        role: employee?.role || "employee",
      });
  const [loading, setLoading] = useState(false);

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

      if (employee) {
        const updateData = { ...formData };

// Don't send empty password
if (!updateData.password) {
  delete updateData.password;
}

await updateEmployee(employee._id, updateData);
        toast.success("Employee updated successfully!");
      } else {
        await createEmployee(formData);
      
        toast.success("Employee created successfully!");
      }

      onEmployeeAdded();
      onClose();

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl w-full max-w-xl p-8">

      <h2 className="text-2xl font-bold mb-6">
  {employee ? "Edit Employee" : "Add Employee"}
</h2>
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="employeeId"
            placeholder="Employee ID"
            value={formData.employeeId}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

{!employee && (
  <input
    type="password"
    name="password"
    placeholder="Password"
    value={formData.password}
    onChange={handleChange}
    className="w-full border rounded-lg p-3"
    required
  />
)}

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="designation"
            placeholder="Designation"
            value={formData.designation}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>

          <div className="flex justify-end gap-3 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
             {loading
  ? employee
    ? "Updating..."
    : "Creating..."
  : employee
  ? "Update Employee"
  : "Create Employee"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EmployeeModal;