import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Dashboard() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <h2 className="mt-5">
        Welcome {user?.name}
      </h2>

      <p>Email : {user?.email}</p>

      <p>Role : {user?.role}</p>

      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-5 py-2 rounded mt-6"
      >
        Logout
      </button>

    </div>
  );
}

export default Dashboard;