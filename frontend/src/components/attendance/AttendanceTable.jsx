import { FaEdit, FaTrash } from "react-icons/fa";

function AttendanceTable({
  attendance,
  onEdit,
  onDelete,
}) {

  if (attendance.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-500">
        No attendance records found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">

      <table className="w-full">

        <thead className="bg-slate-900 text-white">
          <tr>
            <th className="p-4 text-left">Employee</th>
            <th className="p-4 text-left">Department</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Check In</th>
            <th className="p-4 text-left">Check Out</th>
            <th className="p-4 text-left">Date</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>

          {attendance.map((record) => (

            <tr
              key={record._id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4">
                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {record.employee.name.charAt(0)}
                  </div>

                  <div>
                    <p className="font-semibold">
                      {record.employee.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {record.employee.employeeId}
                    </p>
                  </div>

                </div>
              </td>

              <td className="p-4">
                {record.employee.department}
              </td>

              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    record.status === "Present"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                >
                  {record.status}
                </span>
              </td>

              <td className="p-4">
                {record.checkIn}
              </td>

              <td className="p-4">
                {record.checkOut}
              </td>

              <td className="p-4">
                {new Date(record.date).toLocaleDateString()}
              </td>

              <td className="p-4">

                <div className="flex justify-center gap-4">

                  <button
                    onClick={() => onEdit(record)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => onDelete(record)}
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

export default AttendanceTable;