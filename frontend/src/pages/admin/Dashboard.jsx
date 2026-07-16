
// import { useEffect, useState } from "react";
// import {
//   FaUsers,
//   FaTasks,
//   FaCheckCircle,
//   FaClock,
//   FaUserCheck,
//   FaUserTimes,
// } from "react-icons/fa";

// import DashboardLayout from "../../layouts/DashboardLayout";
// import StatCard from "../../components/common/StatCard";
// import { getDashboardStats } from "../../api/dashboardApi";

// import TaskStatusChart from "../../components/dashboard/TaskStatusChart";
// import AttendanceChart from "../../components/dashboard/AttendanceChart";

// function AdminDashboard() {
//   const [stats, setStats] = useState(null);

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const data = await getDashboardStats();
//         setStats(data);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchStats();
//   }, []);

//   if (!stats) {
//     return (
//       <DashboardLayout>
//         <p>Loading Dashboard...</p>
//       </DashboardLayout>
//     );
//   }

//   return (
// <DashboardLayout>
//   <div className="mb-8">
//     <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
//     <p className="text-gray-500 mt-1">
//       Overview of employees, tasks, and attendance
//     </p>
//   </div>

//   {/* Stat Cards */}
//   <section aria-label="Key statistics">
//     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//       <StatCard
//         title="Employees"
//         value={stats.totalEmployees}
//         icon={<FaUsers />}
//         bgColor="bg-blue-600"
//       />
//       <StatCard
//         title="Tasks"
//         value={stats.totalTasks}
//         icon={<FaTasks />}
//         bgColor="bg-green-600"
//       />
//       <StatCard
//         title="Completed"
//         value={stats.completedTasks}
//         icon={<FaCheckCircle />}
//         bgColor="bg-purple-600"
//       />
//       <StatCard
//         title="Pending"
//         value={stats.pendingTasks}
//         icon={<FaClock />}
//         bgColor="bg-red-500"
//       />
//       <StatCard
//         title="Present Today"
//         value={stats.presentToday}
//         icon={<FaUserCheck />}
//         bgColor="bg-emerald-600"
//       />
//       <StatCard
//         title="Absent Today"
//         value={stats.absentToday}
//         icon={<FaUserTimes />}
//         bgColor="bg-orange-500"
//       />
//     </div>
//   </section>

//   {/* Analytics */}
//   <section aria-label="Analytics overview" className="mt-12">
//     <div className="flex items-center justify-between mb-6">
//       <h2 className="text-2xl font-bold text-gray-900">Analytics Overview</h2>
//       <span className="text-sm text-gray-400">
//         Updated {new Date().toLocaleDateString()}
//       </span>
//     </div>

//     <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
//       <TaskStatusChart
//         completed={stats.completedTasks}
//         pending={stats.pendingTasks}
//       />
//       <AttendanceChart
//         present={stats.presentToday}
//         absent={stats.absentToday}
//       />
//     </div>
//   </section>
// </DashboardLayout>
//   );
// }

// export default AdminDashboard;

import { useEffect, useState } from "react";
import {
  FaUsers,
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaUserCheck,
  FaUserTimes,
  FaChartLine,
  FaCalendarAlt,
} from "react-icons/fa";

import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/common/StatCard";
import { getDashboardStats } from "../../api/dashboardApi";

import TaskStatusChart from "../../components/dashboard/TaskStatusChart";
import AttendanceChart from "../../components/dashboard/AttendanceChart";

function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchStats();
  }, []);

  if (!stats) {
    return (
      <DashboardLayout>
        <div className="mb-8 h-28 animate-pulse rounded-2xl bg-slate-100" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl bg-slate-100"
            />
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 xl:grid-cols-2">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-2xl bg-slate-100"
            />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  const completionRate =
    stats.totalTasks === 0
      ? 0
      : Math.round((stats.completedTasks / stats.totalTasks) * 100);

  const totalMarked = stats.presentToday + stats.absentToday;
  const attendanceRate =
    totalMarked === 0
      ? 0
      : Math.round((stats.presentToday / totalMarked) * 100);

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 p-8 text-white shadow-lg shadow-slate-900/10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-slate-300">
            Overview of employees, tasks, and attendance
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm text-slate-200">
          <FaCalendarAlt />
          {new Date().toLocaleDateString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Stat Cards */}
      <section aria-label="Key statistics">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Employees"
            value={stats.totalEmployees}
            icon={<FaUsers />}
            bgColor="bg-blue-600"
          />
          <StatCard
            title="Tasks"
            value={stats.totalTasks}
            icon={<FaTasks />}
            bgColor="bg-green-600"
          />
          <StatCard
            title="Completed"
            value={stats.completedTasks}
            icon={<FaCheckCircle />}
            bgColor="bg-purple-600"
          />
          <StatCard
            title="Pending"
            value={stats.pendingTasks}
            icon={<FaClock />}
            bgColor="bg-red-500"
          />
          <StatCard
            title="Present Today"
            value={stats.presentToday}
            icon={<FaUserCheck />}
            bgColor="bg-emerald-600"
          />
          <StatCard
            title="Absent Today"
            value={stats.absentToday}
            icon={<FaUserTimes />}
            bgColor="bg-orange-500"
          />
        </div>
      </section>

      {/* Progress summary */}
      <section aria-label="Progress summary" className="mt-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-semibold text-slate-700">
                Task Completion Rate
              </p>
              <span className="text-sm font-bold text-purple-600">
                {completionRate}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-600 transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-slate-400">
              {stats.completedTasks} of {stats.totalTasks} tasks completed
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-semibold text-slate-700">
                Today's Attendance Rate
              </p>
              <span className="text-sm font-bold text-emerald-600">
                {attendanceRate}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-500"
                style={{ width: `${attendanceRate}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-slate-400">
              {stats.presentToday} present, {stats.absentToday} absent today
            </p>
          </div>
        </div>
      </section>

      {/* Analytics */}
      <section aria-label="Analytics overview" className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <FaChartLine className="text-blue-600" />
            Analytics Overview
          </h2>
          <span className="text-sm text-slate-400">
            Updated {new Date().toLocaleDateString()}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <TaskStatusChart
              completed={stats.completedTasks}
              pending={stats.pendingTasks}
            />
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <AttendanceChart
              present={stats.presentToday}
              absent={stats.absentToday}
            />
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default AdminDashboard;