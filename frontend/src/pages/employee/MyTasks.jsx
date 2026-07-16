// import { useEffect, useState } from "react";
// import DashboardLayout from "../../layouts/DashboardLayout";
// import { getMyTasks, updateTask } from "../../api/taskApi";
// import { toast } from "react-toastify";

// function MyTasks() {
//   const [tasks, setTasks] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const fetchTasks = async () => {
//     try {
//       setLoading(true);

//       const data = await getMyTasks();

//       setTasks(data);

//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (task, status) => {
//     try {

//       await updateTask(task._id, {
//         ...task,
//         status,
//       });

//       toast.success("Task updated");

//       fetchTasks();

//     } catch (error) {

//       toast.error(
//         error.response?.data?.message ||
//         "Failed to update task"
//       );

//     }
//   };

//   return (
//     <DashboardLayout>

//       <div className="mb-8">

//         <h1 className="text-3xl font-bold">
//           My Tasks
//         </h1>

//         <p className="text-gray-500">
//           Tasks assigned to you
//         </p>

//       </div>

//       {loading ? (

//         <p>Loading...</p>

//       ) : (

//         <div className="space-y-6">

//           {tasks.map((task) => (

//             <div
//               key={task._id}
//               className="bg-white rounded-xl shadow-md p-6"
//             >

//               <div className="flex justify-between">

//                 <div>

//                   <h2 className="text-xl font-bold">
//                     {task.title}
//                   </h2>

//                   <p className="text-gray-500 mt-2">
//                     {task.description}
//                   </p>

//                   <p className="mt-3">
//                     <strong>Priority :</strong> {task.priority}
//                   </p>

//                   <p>
//                     <strong>Due Date :</strong>{" "}
//                     {new Date(task.dueDate).toLocaleDateString()}
//                   </p>

//                 </div>

//                 <div>

//                   <select
//                     value={task.status}
//                     onChange={(e) =>
//                       handleStatusChange(
//                         task,
//                         e.target.value
//                       )
//                     }
//                     className="border rounded-lg p-2"
//                   >
//                     <option>Pending</option>
//                     <option>In Progress</option>
//                     <option>Completed</option>
//                   </select>

//                 </div>

//               </div>

//             </div>

//           ))}

//         </div>

//       )}

//     </DashboardLayout>
//   );
// }

// export default MyTasks;

import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getMyTasks, updateTask } from "../../api/taskApi";
import { toast } from "react-toastify";

function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const data = await getMyTasks();

      setTasks(data);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (task, status) => {
    try {

      await updateTask(task._id, {
        ...task,
        status,
      });

      toast.success("Task updated");

      fetchTasks();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to update task"
      );

    }
  };

  const statusStyles = {
    Pending: "bg-rose-50 text-rose-700 ring-1 ring-rose-200",
    "In Progress": "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    Completed: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  };

  const priorityStyles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-orange-100 text-orange-700",
    Low: "bg-slate-100 text-slate-600",
  };

  const selectAccent = {
    Pending: "border-rose-200 text-rose-700 focus:ring-rose-300",
    "In Progress": "border-amber-200 text-amber-700 focus:ring-amber-300",
    Completed: "border-emerald-200 text-emerald-700 focus:ring-emerald-300",
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 p-8 text-white shadow-lg shadow-slate-900/10">
        <h1 className="text-3xl font-bold tracking-tight">My Tasks</h1>
        <p className="text-slate-300">Tasks assigned to you</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl bg-slate-100"
            />
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
          <p className="font-medium text-slate-600">No tasks assigned</p>
          <p className="text-sm text-slate-400">
            New tasks will show up here once assigned to you.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex flex-col justify-between gap-5 sm:flex-row">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-bold text-slate-900">
                      {task.title}
                    </h2>

                    {task.priority && (
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                          priorityStyles[task.priority] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {task.priority} priority
                      </span>
                    )}

                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                        statusStyles[task.status] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>

                  {task.description && (
                    <p className="mt-2 text-slate-500">
                      {task.description}
                    </p>
                  )}

                  <p className="mt-4 text-sm text-slate-500">
                    Due{" "}
                    <span className="font-medium text-slate-700">
                      {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-start sm:items-end">
                  <label className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                    Status
                  </label>
                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task, e.target.value)
                    }
                    className={`rounded-lg border bg-white px-3 py-2 text-sm font-medium shadow-sm outline-none transition-colors focus:ring-2 ${
                      selectAccent[task.status] ||
                      "border-slate-200 text-slate-700 focus:ring-slate-300"
                    }`}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}

export default MyTasks;