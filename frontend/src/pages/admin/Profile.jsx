import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../api/axios";

function AdminProfile() {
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
        <p>Loading...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-8 text-white mb-8">

        <h1 className="text-3xl font-bold">
          Admin Profile
        </h1>

        <p className="text-blue-100 mt-2">
          Manage your account information
        </p>

      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8">

        <div className="flex flex-col md:flex-row items-center gap-8">

          <div className="w-28 h-28 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center text-5xl font-bold shadow-lg">
            {profile?.name?.charAt(0).toUpperCase()}
          </div>

          <div>

            <h2 className="text-3xl font-bold">
              {profile?.name}
            </h2>

            <p className="text-gray-500 mt-2">
              {profile?.designation}
            </p>

            <div className="flex gap-3 mt-4">

              <span className="bg-red-100 text-red-700 px-4 py-1 rounded-full">
                Administrator
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full">
                {profile?.department}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* Information */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <InfoCard title="Employee ID" value={profile?.employeeId} />
        <InfoCard title="Email" value={profile?.email} />
        <InfoCard title="Department" value={profile?.department} />
        <InfoCard title="Designation" value={profile?.designation} />
        <InfoCard title="Role" value={profile?.role} />

      </div>

    </DashboardLayout>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <p className="text-xl font-semibold mt-2">
        {value}
      </p>

    </div>
  );
}

export default AdminProfile;