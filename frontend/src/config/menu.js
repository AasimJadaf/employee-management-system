import {
    FaHome,
    FaUsers,
    FaTasks,
    FaClipboardCheck,
    FaUser,
    
  } from "react-icons/fa";
  
  export const adminMenu = [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: FaHome,
    },
    {
      title: "Employees",
      path: "/admin/employees",
      icon: FaUsers,
    },
    {
      title: "Tasks",
      path: "/admin/tasks",
      icon: FaTasks,
    },
    {
      title: "Attendance",
      path: "/admin/attendance",
      icon: FaClipboardCheck,
    },
    {
      title: "Profile",
      path: "/admin/profile",
      icon: FaUser,
    },
    
  ];
  
  export const employeeMenu = [
    {
      title: "Dashboard",
      path: "/employee/dashboard",
      icon: FaHome,
    },
    {
      title: "My Tasks",
      path: "/employee/tasks",
      icon: FaTasks,
    },
    {
      title: "My Attendance",
      path: "/employee/attendance",
      icon: FaClipboardCheck,
    },
    {
      title: "Profile",
      path: "/employee/profile",
      icon: FaUser,
    },
  ];
   
    
  