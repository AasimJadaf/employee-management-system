// import { useEffect, useState } from "react";
// import DashboardLayout from "../../layouts/DashboardLayout";
// import AttendanceTable from "../../components/attendance/AttendanceTable";
// import AttendanceModal from "../../components/attendance/AttendanceModal";

// import {
//   getAttendance,
//   deleteAttendance,
// } from "../../api/attendanceApi";

// import { FaPlus, FaSearch } from "react-icons/fa";
// import { toast } from "react-toastify";

// function Attendance() {
//   const [attendance, setAttendance] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [showModal, setShowModal] = useState(false);
//   const [editingAttendance, setEditingAttendance] = useState(null);

//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     fetchAttendance();
//   }, []);

//   const fetchAttendance = async () => {
//     try {
//       setLoading(true);

//       const data = await getAttendance();

//       setAttendance(data);

//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (record) => {

//     const confirmDelete = window.confirm(
//       `Delete attendance of ${record.employee.name}?`
//     );

//     if (!confirmDelete) return;

//     try {

//       await deleteAttendance(record._id);

//       toast.success("Attendance deleted");

//       fetchAttendance();

//     } catch (error) {

//       toast.error(
//         error.response?.data?.message ||
//         "Delete failed"
//       );

//     }
//   };

//   const filteredAttendance = attendance.filter((item) => {
//     if (!item.employee) return false;
  
//     return item.employee.name
//       .toLowerCase()
//       .includes(search.toLowerCase());
//   });

//   return (
//     <DashboardLayout>

//       <div className="flex justify-between items-center mb-8">

//         <div>
//           <h1 className="text-3xl font-bold">
//             Attendance
//           </h1>

//           <p className="text-gray-500">
//             Manage attendance records
//           </p>
//         </div>

//         <button
//           onClick={() => {
//             setEditingAttendance(null);
//             setShowModal(true);
//           }}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2"
//         >
//           <FaPlus />
//           Mark Attendance
//         </button>

//       </div>

//       <div className="relative mb-6">

//         <FaSearch className="absolute left-4 top-4 text-gray-400" />

//         <input
//           type="text"
//           placeholder="Search employee..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-full md:w-96 border rounded-lg pl-12 pr-4 py-3"
//         />

//       </div>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <AttendanceTable
//           attendance={filteredAttendance}
//           onEdit={(record) => {
//             setEditingAttendance(record);
//             setShowModal(true);
//           }}
//           onDelete={handleDelete}
//         />
//       )}

//       {showModal && (
//         <AttendanceModal
//           attendance={editingAttendance}
//           onClose={() => {
//             setShowModal(false);
//             setEditingAttendance(null);
//           }}
//           onAttendanceAdded={fetchAttendance}
//         />
//       )}

//     </DashboardLayout>
//   );
// }

// export default Attendance;

import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import AttendanceTable from "../../components/attendance/AttendanceTable";
import AttendanceModal from "../../components/attendance/AttendanceModal";

import {
  getAttendance,
  deleteAttendance,
} from "../../api/attendanceApi";

import {
  FaPlus,
  FaSearch,
  FaCalendarCheck,
  FaUserCheck,
  FaUserTimes,
  FaClock,
} from "react-icons/fa";
import { toast } from "react-toastify";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editingAttendance, setEditingAttendance] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      setLoading(true);

      const data = await getAttendance();

      setAttendance(data);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (record) => {

    const confirmDelete = window.confirm(
      `Delete attendance of ${record.employee.name}?`
    );

    if (!confirmDelete) return;

    try {

      await deleteAttendance(record._id);

      toast.success("Attendance deleted");

      fetchAttendance();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Delete failed"
      );

    }
  };

  const filteredAttendance = attendance.filter((item) => {
    if (!item.employee) return false;
  
    return item.employee.name
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  const presentCount = attendance.filter(
    (item) => item.status === "Present"
  ).length;

  const absentCount = attendance.filter(
    (item) => item.status === "Absent"
  ).length;

  const otherCount = attendance.length - presentCount - absentCount;

  const summaryCards = [
    {
      label: "Total Records",
      value: attendance.length,
      icon: FaCalendarCheck,
      accent: "text-blue-600",
      chip: "bg-blue-50",
    },
    {
      label: "Present",
      value: presentCount,
      icon: FaUserCheck,
      accent: "text-emerald-600",
      chip: "bg-emerald-50",
    },
    {
      label: "Absent",
      value: absentCount,
      icon: FaUserTimes,
      accent: "text-rose-600",
      chip: "bg-rose-50",
    },
    {
      label: "Other",
      value: otherCount,
      icon: FaClock,
      accent: "text-amber-600",
      chip: "bg-amber-50",
    },
  ];

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 p-8 text-white shadow-lg shadow-slate-900/10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
          <p className="text-slate-300">Manage attendance records</p>
        </div>

        <button
          onClick={() => {
            setEditingAttendance(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-blue-500"
        >
          <FaPlus />
          Mark Attendance
        </button>
      </div>

      {/* Summary cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map(({ label, value, icon: Icon, accent, chip }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
          >
            <div
              className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg ${chip}`}
            >
              <Icon className={accent} />
            </div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            {loading ? (
              <div className="mt-1 h-7 w-10 animate-pulse rounded bg-slate-100" />
            ) : (
              <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
            )}
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-slate-200 py-3 pl-12 pr-4 shadow-sm outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-100 md:w-96"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        {loading ? (
          <div className="space-y-3 p-6">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-12 animate-pulse rounded-lg bg-slate-100"
              />
            ))}
          </div>
        ) : filteredAttendance.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FaCalendarCheck className="mb-3 text-3xl text-slate-300" />
            <p className="font-medium text-slate-600">
              No attendance records found
            </p>
            <p className="text-sm text-slate-400">
              {search
                ? "Try a different search term."
                : "Mark attendance to see records here."}
            </p>
          </div>
        ) : (
          <AttendanceTable
            attendance={filteredAttendance}
            onEdit={(record) => {
              setEditingAttendance(record);
              setShowModal(true);
            }}
            onDelete={handleDelete}
          />
        )}
      </div>

      {showModal && (
        <AttendanceModal
          attendance={editingAttendance}
          onClose={() => {
            setShowModal(false);
            setEditingAttendance(null);
          }}
          onAttendanceAdded={fetchAttendance}
        />
      )}
    </DashboardLayout>
  );
}

export default Attendance;