

import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { adminMenu, employeeMenu } from "../../config/menu";

function Sidebar() {
  const { user } = useAuth();

  const menu = user?.role === "admin" ? adminMenu : employeeMenu;

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white">
      <div className="text-2xl font-bold p-6 border-b border-slate-700">
      <div className="p-6 border-b border-slate-700">
  <h1 className="text-2xl font-bold">
    EMS
  </h1>

  <p className="text-gray-400 text-sm">
    Employee Management
  </p>
</div>
      </div>

      <nav className="mt-5">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-800"
                }`
              }
            >
              <Icon size={18} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;