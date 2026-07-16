// import { useNavigate } from "react-router-dom";
// import useAuth from "../../hooks/useAuth";

// function Navbar() {

//   const { user, logout } = useAuth();

//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   return (
//     <header className="bg-white shadow h-16 flex justify-between items-center px-8">

//       <h1 className="text-xl font-semibold">
//         Employee Management System
//       </h1>

//       <div className="flex items-center gap-5">

//         <div>

//           <p className="font-semibold">
//             {user?.name}
//           </p>

//           <p className="text-sm text-gray-500">
//             {user?.role}
//           </p>

//         </div>

//         <button
//           onClick={handleLogout}
//           className="bg-red-500 text-white px-4 py-2 rounded"
//         >
//           Logout
//         </button>

//       </div>

//     </header>
//   );
// }

// export default Navbar;

import { FaBell, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-white shadow-sm border-b px-8 h-16 flex justify-between items-center">
      <div>
        <h2 className="text-xl font-bold text-gray-800">
          Employee Management System
        </h2>
        <p className="text-sm text-gray-500">
          Welcome back 👋
        </p>
      </div>

      <div className="flex items-center gap-6">
        <FaBell
          className="text-gray-600 text-xl cursor-pointer hover:text-blue-600"
        />

        <div className="flex items-center gap-3">
          <FaUserCircle className="text-4xl text-blue-600" />

          <div>
            <p className="font-semibold">
              {user?.name}
            </p>

            <p className="text-sm text-gray-500 capitalize">
              {user?.role}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-lg text-white"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;