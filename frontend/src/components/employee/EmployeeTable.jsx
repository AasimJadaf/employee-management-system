import { FaEdit, FaTrash } from "react-icons/fa";
function EmployeeTable({
  employees,
  onEdit,
  onDelete,
}) {
  if (employees.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-500">
        No employees found.
      </div>
    );
  }
    return (
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
        <thead className="bg-slate-900 text-white">
  <tr>
    <th className="p-4 text-left">Employee</th>
    <th className="p-4 text-left">Email</th>
    <th className="p-4 text-left">Department</th>
    <th className="p-4 text-left">Designation</th>
    <th className="p-4 text-left">Role</th>
    <th className="p-4 text-center">Actions</th>
  </tr>
</thead>
  
          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">
  <div className="flex items-center gap-3">

    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
      {employee.name.charAt(0)}
    </div>

    <div>
      <p className="font-semibold">
        {employee.name}
      </p>

      <p className="text-sm text-gray-500">
        {employee.employeeId}
      </p>
    </div>

  </div>
</td>
                <td className="p-4">{employee.email}</td>
                <td className="p-4">{employee.department}</td>
                <td className="p-4">{employee.designation}</td>
                <td className="p-4">
  <span
    className={`px-3 py-1 rounded-full text-white text-sm ${
      employee.role === "admin"
        ? "bg-red-500"
        : "bg-green-500"
    }`}
  >
    {employee.role}
  </span>
</td>

<td className="p-4">
  <div className="flex justify-center gap-4">

  <button
  onClick={() => onEdit(employee)}
  className="text-blue-600 hover:text-blue-800"
>
  <FaEdit />
</button>
<button
  onClick={() => onDelete(employee)}
  className="text-red-600 hover:text-red-800"
>
  <FaTrash />
</button>

  </div>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  
  export default EmployeeTable;