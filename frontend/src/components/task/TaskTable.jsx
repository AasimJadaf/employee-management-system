import { FaEdit, FaTrash } from "react-icons/fa";

function TaskTable({ tasks,
    onEdit,
    onDelete, }) {

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-10 text-center text-gray-500">
        No tasks found.
      </div>
    );
  }

  return (

    <div className="bg-white rounded-xl shadow-md overflow-hidden">

      <table className="w-full">

        <thead className="bg-slate-900 text-white">

          <tr>

            <th className="p-4 text-left">Title</th>
            <th className="p-4 text-left">Assigned To</th>
            <th className="p-4 text-left">Priority</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Due Date</th>
            <th className="p-4 text-center">Actions</th>

          </tr>

        </thead>

        <tbody>

          {tasks.map((task)=>(

            <tr
              key={task._id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4 font-semibold">
                {task.title}
              </td>

              <td className="p-4">
                {task.assignedTo?.name}
              </td>

              <td className="p-4">

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm
                  ${
                    task.priority==="High"
                    ? "bg-red-500"
                    : task.priority==="Medium"
                    ? "bg-yellow-500"
                    : "bg-green-500"
                  }`}
                >

                  {task.priority}

                </span>

              </td>

              <td className="p-4">

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm
                  ${
                    task.status==="Completed"
                    ? "bg-green-600"
                    : task.status==="In Progress"
                    ? "bg-blue-500"
                    : "bg-orange-500"
                  }`}
                >

                  {task.status}

                </span>

              </td>

              <td className="p-4">
                {new Date(task.dueDate).toLocaleDateString()}
              </td>

              <td className="p-4">

                <div className="flex justify-center gap-4">

                <button
  onClick={() => onEdit(task)}
  className="text-blue-600 hover:text-blue-800"
>
  <FaEdit />
</button>

<button
  onClick={() => onDelete(task)}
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

export default TaskTable;