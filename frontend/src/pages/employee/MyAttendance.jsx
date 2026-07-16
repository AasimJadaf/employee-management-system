// import { useEffect, useState } from "react";
// import DashboardLayout from "../../layouts/DashboardLayout";
// import { getMyAttendance } from "../../api/attendanceApi";

// function MyAttendance() {
//   const [attendance, setAttendance] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchAttendance();
//   }, []);

//   const fetchAttendance = async () => {
//     try {
//       setLoading(true);

//       const data = await getMyAttendance();

//       setAttendance(data);

//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <DashboardLayout>

//       <div className="mb-8">

//         <h1 className="text-3xl font-bold">
//           My Attendance
//         </h1>

//         <p className="text-gray-500">
//           View your attendance history
//         </p>

//       </div>

//       {loading ? (

//         <p>Loading...</p>

//       ) : attendance.length === 0 ? (

//         <div className="bg-white rounded-xl shadow-md p-8 text-center text-gray-500">
//           No attendance records found.
//         </div>

//       ) : (

//         <div className="bg-white rounded-xl shadow-md overflow-hidden">

//           <table className="w-full">

//             <thead className="bg-slate-900 text-white">

//               <tr>

//                 <th className="p-4 text-left">Date</th>
//                 <th className="p-4 text-left">Status</th>
//                 <th className="p-4 text-left">Check In</th>
//                 <th className="p-4 text-left">Check Out</th>

//               </tr>

//             </thead>

//             <tbody>

//               {attendance.map((record) => (

//                 <tr
//                   key={record._id}
//                   className="border-b hover:bg-gray-50"
//                 >

//                   <td className="p-4">
//                     {new Date(record.date).toLocaleDateString()}
//                   </td>

//                   <td className="p-4">

//                     <span
//                       className={`px-3 py-1 rounded-full text-white text-sm ${
//                         record.status === "Present"
//                           ? "bg-green-500"
//                           : "bg-red-500"
//                       }`}
//                     >
//                       {record.status}
//                     </span>

//                   </td>

//                   <td className="p-4">
//                     {record.checkIn}
//                   </td>

//                   <td className="p-4">
//                     {record.checkOut}
//                   </td>

//                 </tr>

//               ))}

//             </tbody>

//           </table>

//         </div>

//       )}

//     </DashboardLayout>
//   );
// }

// export default MyAttendance;

import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getMyAttendance } from "../../api/attendanceApi";

function MyAttendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      setLoading(true);

      const data = await getMyAttendance();

      setAttendance(data);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const presentCount = attendance.filter((r) => r.status === "Present").length;
  const absentCount = attendance.length - presentCount;

  return (
    <DashboardLayout>

      <div className="mb-8 flex flex-col gap-1">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          My Attendance
        </h1>
        <p className="text-sm text-gray-500">
          View your attendance history
        </p>
      </div>

      {!loading && attendance.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Total Records
            </p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">
              {attendance.length}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Present
            </p>
            <p className="text-2xl font-semibold text-emerald-600 mt-1">
              {presentCount}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Absent
            </p>
            <p className="text-2xl font-semibold text-red-500 mt-1">
              {absentCount}
            </p>
          </div>
        </div>
      )}

      {loading ? (

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="h-10 bg-gray-100 rounded"></div>
            <div className="h-10 bg-gray-100 rounded"></div>
            <div className="h-10 bg-gray-100 rounded"></div>
          </div>
        </div>

      ) : attendance.length === 0 ? (

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <span className="text-gray-400 text-xl">📋</span>
          </div>
          <p className="text-gray-600 font-medium">No attendance records found</p>
          <p className="text-gray-400 text-sm mt-1">
            Your attendance history will appear here once available.
          </p>
        </div>

      ) : (

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 text-left font-medium tracking-wide">Date</th>
                  <th className="p-4 text-left font-medium tracking-wide">Status</th>
                  <th className="p-4 text-left font-medium tracking-wide">Check In</th>
                  <th className="p-4 text-left font-medium tracking-wide">Check Out</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {attendance.map((record) => (

                  <tr
                    key={record._id}
                    className="hover:bg-slate-50 transition-colors"
                  >

                    <td className="p-4 text-gray-700 font-medium">
                      {new Date(record.date).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>

                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                          record.status === "Present"
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                            : "bg-red-50 text-red-600 ring-1 ring-red-200"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            record.status === "Present" ? "bg-emerald-500" : "bg-red-500"
                          }`}
                        ></span>
                        {record.status}
                      </span>
                    </td>

                    <td className="p-4 text-gray-600">
                      {record.checkIn || <span className="text-gray-300">—</span>}
                    </td>

                    <td className="p-4 text-gray-600">
                      {record.checkOut || <span className="text-gray-300">—</span>}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>
          </div>

        </div>

      )}

    </DashboardLayout>
  );
}

export default MyAttendance;