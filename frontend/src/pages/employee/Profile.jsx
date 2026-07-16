// import { useEffect, useState } from "react";
// import DashboardLayout from "../../layouts/DashboardLayout";
// import api from "../../api/axios";

// function Profile() {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       const { data } = await api.get("/employees/profile");
//       setProfile(data);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <DashboardLayout>
//         <p>Loading...</p>
//       </DashboardLayout>
//     );
//   }

//   return (
//     <DashboardLayout>

// <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-8 text-white mb-8">

// <h1 className="text-3xl font-bold">
// My Profile
// </h1>

// <p className="text-blue-100 mt-2">
// Manage your personal information
// </p>

// </div>

//       <div className="bg-white rounded-xl shadow-md p-8 max-w-3xl">

//         <div className="flex items-center gap-6 mb-8">

//         <div className="w-28 h-28 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center text-5xl font-bold shadow-lg">
//   {profile?.name?.charAt(0).toUpperCase()}
// </div>

//           <div>
//             <h2 className="text-2xl font-bold">
//               {profile?.name}
//             </h2>

//             <p className="text-gray-500">
//               {profile?.designation}
//             </p>
//           </div>

//         </div>

//         <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">

//   <div className="flex flex-col md:flex-row items-center gap-8">

//           <div>
//           <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full">Employee</span>
//             <p className="font-semibold">{profile?.employeeId}</p>
//           </div>

//           <div>
//          < span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full">Email</span>
//             <p className="font-semibold">{profile?.email}</p>
//           </div>

//           <div>
//           <span className="bg-blue-100 text-green-700 px-4 py-1 rounded-full">Development</span>
//             <p className="font-semibold">{profile?.department}</p>
//           </div>

//           <div>
//           <span className="bg-green-100 text-blue-700 px-4 py-1 rounded-full">Designation</span>
//             <p className="font-semibold">{profile?.designation}</p>
//           </div>

//           <div>
//           <span className="bg-blue-100 text-green-700 px-4 py-1 rounded-full">Role</span>

//             <span
//               className={`inline-block px-5 py-2 rounded-full text-white font-semibold ${
//                 profile?.role === "admin"
//                   ? "bg-red-500"
//                   : "bg-green-500"
//               }`}
//             >
//               {profile?.role}
//             </span>
//           </div>
// </div>
//         </div>

//       </div>

//     </DashboardLayout>
//   );
// }

// export default Profile;


import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../api/axios";
import {
  FaIdBadge,
  FaEnvelope,
  FaBuilding,
  FaBriefcase,
  FaShieldAlt,
  FaUserCircle,
} from "react-icons/fa";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await api.get("/employees/profile");
      setProfile(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="mb-8 h-32 animate-pulse rounded-2xl bg-slate-100" />
        <div className="max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-8 flex items-center gap-6">
            <div className="h-28 w-28 animate-pulse rounded-full bg-slate-100" />
            <div className="space-y-3">
              <div className="h-6 w-40 animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded-xl bg-slate-100"
              />
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const isAdmin = profile?.role === "admin";

  const infoItems = [
    {
      label: "Employee ID",
      value: profile?.employeeId,
      icon: FaIdBadge,
      accent: "text-blue-600",
      chip: "bg-blue-50",
    },
    {
      label: "Email",
      value: profile?.email,
      icon: FaEnvelope,
      accent: "text-indigo-600",
      chip: "bg-indigo-50",
    },
    {
      label: "Department",
      value: profile?.department,
      icon: FaBuilding,
      accent: "text-emerald-600",
      chip: "bg-emerald-50",
    },
    {
      label: "Designation",
      value: profile?.designation,
      icon: FaBriefcase,
      accent: "text-amber-600",
      chip: "bg-amber-50",
    },
  ];

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 p-8 text-white shadow-lg shadow-slate-900/10">
        <h1 className="flex items-center gap-3 text-3xl font-bold">
          <FaUserCircle className="text-blue-200" />
          My Profile
        </h1>
        <p className="mt-2 text-blue-100">
          Manage your personal information
        </p>
      </div>

      <div className="max-w-3xl rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        {/* Identity block */}
        <div className="mb-8 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-5xl font-bold text-white shadow-lg ring-4 ring-blue-50">
            {profile?.name?.charAt(0).toUpperCase()}
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-slate-900">
              {profile?.name}
            </h2>
            <p className="text-slate-500">{profile?.designation}</p>

            <span
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-sm font-semibold text-white shadow-sm ${
                isAdmin ? "bg-red-500" : "bg-emerald-500"
              }`}
            >
              <FaShieldAlt className="text-xs" />
              {isAdmin ? "Admin" : "Employee"}
            </span>
          </div>
        </div>

        {/* Info grid */}
        <div className="grid gap-4 border-t border-slate-100 pt-8 sm:grid-cols-2">
          {infoItems.map(({ label, value, icon: Icon, accent, chip }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-xl border border-slate-100 p-4 transition-colors hover:bg-slate-50"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${chip}`}
              >
                <Icon className={accent} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  {label}
                </p>
                <p className="truncate font-semibold text-slate-800">
                  {value || "—"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Profile;


