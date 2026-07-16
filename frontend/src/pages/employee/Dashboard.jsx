

// import { useEffect, useState } from "react";
// import DashboardLayout from "../../layouts/DashboardLayout";
// import useAuth from "../../hooks/useAuth";

// import { getMyTasks } from "../../api/taskApi";
// import { getMyAttendance } from "../../api/attendanceApi";

// import {
//   FaTasks,
//   FaCheckCircle,
//   FaClock,
//   FaClipboardCheck,
// } from "react-icons/fa";

// function EmployeeDashboard() {
//   const { user } = useAuth();

//   const [tasks, setTasks] = useState([]);
//   const [attendance, setAttendance] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       const taskData = await getMyTasks();
//       const attendanceData = await getMyAttendance();

//       setTasks(taskData);
//       setAttendance(attendanceData);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const totalTasks = tasks.length;

//   const completedTasks = tasks.filter(
//     (task) => task.status === "Completed"
//   ).length;

//   const pendingTasks = tasks.filter(
//     (task) => task.status !== "Completed"
//   ).length;

//   const attendancePercentage =
//     attendance.length === 0
//       ? 0
//       : Math.round(
//           (attendance.filter(
//             (item) => item.status === "Present"
//           ).length /
//             attendance.length) *
//             100
//         );

//   const statusStyles = {
//     Completed: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
//     "In Progress": "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
//   };

//   const statCards = [
//     {
//       label: "Assigned Tasks",
//       value: totalTasks,
//       icon: FaTasks,
//       accent: "text-blue-600",
//       chip: "bg-blue-50",
//     },
//     {
//       label: "Completed",
//       value: completedTasks,
//       icon: FaCheckCircle,
//       accent: "text-emerald-600",
//       chip: "bg-emerald-50",
//     },
//     {
//       label: "Pending",
//       value: pendingTasks,
//       icon: FaClock,
//       accent: "text-amber-500",
//       chip: "bg-amber-50",
//     },
//     {
//       label: "Attendance",
//       value: `${attendancePercentage}%`,
//       icon: FaClipboardCheck,
//       accent: "text-indigo-600",
//       chip: "bg-indigo-50",
//     },
//   ];

//   return (
//     <DashboardLayout>
//       {/* Header */}
//       <div className="mb-8 flex flex-col gap-1 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 p-8 text-white shadow-lg shadow-slate-900/10">
//         <h1 className="text-3xl font-bold tracking-tight">
//           Welcome back, {user?.name} 👋
//         </h1>
//         <p className="text-slate-300">
//           Here's a quick overview of your work today.
//         </p>
//       </div>

//       {/* Stat cards */}
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
//         {statCards.map(({ label, value, icon: Icon, accent, chip }) => (
//           <div
//             key={label}
//             className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
//           >
//             <div
//               className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${chip}`}
//             >
//               <Icon className={`text-2xl ${accent}`} />
//             </div>

//             <p className="text-sm font-medium text-slate-500">{label}</p>

//             {loading ? (
//               <div className="mt-2 h-8 w-16 animate-pulse rounded bg-slate-100" />
//             ) : (
//               <h2 className="mt-1 text-3xl font-bold text-slate-900">
//                 {value}
//               </h2>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Recent tasks */}
//       <div className="mt-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
//         <div className="mb-5 flex items-center justify-between">
//           <h2 className="text-xl font-bold text-slate-900">Recent Tasks</h2>
//           {totalTasks > 0 && (
//             <span className="text-sm text-slate-400">
//               Showing {Math.min(5, totalTasks)} of {totalTasks}
//             </span>
//           )}
//         </div>

//         {loading ? (
//           <div className="space-y-4">
//             {[...Array(3)].map((_, i) => (
//               <div
//                 key={i}
//                 className="h-14 animate-pulse rounded-lg bg-slate-100"
//               />
//             ))}
//           </div>
//         ) : tasks.length === 0 ? (
//           <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-12 text-center">
//             <FaTasks className="mb-3 text-3xl text-slate-300" />
//             <p className="font-medium text-slate-600">No tasks assigned</p>
//             <p className="text-sm text-slate-400">
//               New tasks will show up here once assigned to you.
//             </p>
//           </div>
//         ) : (
//           <div className="divide-y divide-slate-100">
//             {tasks.slice(0, 5).map((task) => (
//               <div
//                 key={task._id}
//                 className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
//               >
//                 <div className="min-w-0">
//                   <p className="truncate font-semibold text-slate-800">
//                     {task.title}
//                   </p>
//                   <p className="text-sm text-slate-500">
//                     Due {new Date(task.dueDate).toLocaleDateString()}
//                   </p>
//                 </div>

//                 <span
//                   className={`shrink-0 rounded-full px-4 py-1 text-sm font-medium ${
//                     statusStyles[task.status] ||
//                     "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
//                   }`}
//                 >
//                   {task.status}
//                 </span>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </DashboardLayout>
//   );
// }

// export default EmployeeDashboard;

import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import useAuth from "../../hooks/useAuth";

import { getMyTasks } from "../../api/taskApi";
import { getMyAttendance } from "../../api/attendanceApi";

import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaClipboardCheck,
} from "react-icons/fa";

function EmployeeDashboard() {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const taskData = await getMyTasks();
      const attendanceData = await getMyAttendance();

      setTasks(taskData);
      setAttendance(attendanceData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "Completed"
  ).length;

  const attendancePercentage =
    attendance.length === 0
      ? 0
      : Math.round(
          (attendance.filter(
            (item) => item.status === "Present"
          ).length /
            attendance.length) *
            100
        );

  const statusStyles = {
    Completed: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    "In Progress": "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  };

  const statCards = [
    {
      label: "Assigned Tasks",
      value: totalTasks,
      icon: FaTasks,
      accent: "text-blue-600",
      chip: "bg-blue-50",
      ring: "group-hover:ring-blue-200",
      bar: "from-blue-500 to-blue-400",
    },
    {
      label: "Completed",
      value: completedTasks,
      icon: FaCheckCircle,
      accent: "text-emerald-600",
      chip: "bg-emerald-50",
      ring: "group-hover:ring-emerald-200",
      bar: "from-emerald-500 to-emerald-400",
    },
    {
      label: "Pending",
      value: pendingTasks,
      icon: FaClock,
      accent: "text-amber-500",
      chip: "bg-amber-50",
      ring: "group-hover:ring-amber-200",
      bar: "from-amber-500 to-amber-400",
    },
    {
      label: "Attendance",
      value: `${attendancePercentage}%`,
      icon: FaClipboardCheck,
      accent: "text-indigo-600",
      chip: "bg-indigo-50",
      ring: "group-hover:ring-indigo-200",
      bar: "from-indigo-500 to-indigo-400",
    },
  ];

  return (
    <DashboardLayout>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-enter {
          animation: fadeSlideUp 0.5s ease-out both;
        }
        @keyframes shimmer {
          0% { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        .animate-shimmer {
          background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 37%, #f1f5f9 63%);
          background-size: 400px 100%;
          animation: shimmer 1.4s ease-in-out infinite;
        }
      `}</style>

      {/* Header */}
      <div className="animate-enter relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-900 to-blue-800 p-8 text-white shadow-lg shadow-indigo-900/20">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-2xl"></div>
        <div className="absolute -bottom-12 right-24 h-32 w-32 rounded-full bg-blue-400/10 blur-2xl"></div>

        <div className="relative flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {user?.name} 👋
          </h1>
          <p className="text-slate-300">
            Here's a quick overview of your work today.
          </p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, accent, chip, ring, bar }, i) => (
          <div
            key={label}
            style={{ animationDelay: `${i * 80}ms` }}
            className={`animate-enter group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm ring-1 ring-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${ring}`}
          >
            <div
              className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${chip} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
            >
              <Icon className={`text-2xl ${accent}`} />
            </div>

            <p className="text-sm font-medium text-slate-500">{label}</p>

            {loading ? (
              <div className="mt-2 h-8 w-16 rounded animate-shimmer" />
            ) : (
              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                {value}
              </h2>
            )}

            <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${bar} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
          </div>
        ))}
      </div>

      {/* Recent tasks */}
      <div className="animate-enter mt-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm" style={{ animationDelay: "320ms" }}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Recent Tasks</h2>
          {totalTasks > 0 && (
            <span className="text-sm text-slate-400">
              Showing {Math.min(5, totalTasks)} of {totalTasks}
            </span>
          )}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-14 rounded-lg animate-shimmer"
              />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-12 text-center">
            <FaTasks className="mb-3 text-3xl text-slate-300" />
            <p className="font-medium text-slate-600">No tasks assigned</p>
            <p className="text-sm text-slate-400">
              New tasks will show up here once assigned to you.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {tasks.slice(0, 5).map((task, i) => (
              <div
                key={task._id}
                style={{ animationDelay: `${360 + i * 60}ms` }}
                className="animate-enter group flex items-center justify-between gap-4 rounded-lg py-4 px-2 -mx-2 transition-colors duration-200 hover:bg-slate-50 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      task.status === "Completed"
                        ? "bg-emerald-500"
                        : task.status === "In Progress"
                        ? "bg-amber-500"
                        : "bg-rose-500"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-800">
                      {task.title}
                    </p>
                    <p className="text-sm text-slate-500">
                      Due {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-4 py-1 text-sm font-medium transition-transform duration-200 group-hover:scale-105 ${
                    statusStyles[task.status] ||
                    "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
                  }`}
                >
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default EmployeeDashboard;