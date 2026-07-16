

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import AdminDashboard from "../pages/admin/Dashboard";
import EmployeeDashboard from "../pages/employee/Dashboard";
import RoleProtectedRoute from "../components/RoleProtectedRoute";
import Employees from "../pages/admin/Employees";
import Tasks from "../pages/admin/Tasks";
import Attendance from "../pages/admin/Attendance";
import MyTasks from "../pages/employee/MyTasks";
import MyAttendance from "../pages/employee/MyAttendance";
import EmployeeProfile from "../pages/employee/Profile";
import Profile from "../pages/employee/Profile";
import AdminProfile from "../pages/admin/Profile";


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

<Route path="/register" element={<Register />} />

<Route
  path="/admin/dashboard"
  element={
    <RoleProtectedRoute allowedRole="admin">
      <AdminDashboard />
    </RoleProtectedRoute>
  }
/>

<Route
  path="/employee/dashboard"
  element={
    <RoleProtectedRoute allowedRole="employee">
      <EmployeeDashboard />
    </RoleProtectedRoute>
  }
/>

<Route
  path="/admin/employees"
  element={
    <RoleProtectedRoute allowedRole="admin">
      <Employees />
    </RoleProtectedRoute>
  }
/>

<Route
  path="/admin/tasks"
  element={
    <RoleProtectedRoute allowedRole="admin">
      <Tasks />
    </RoleProtectedRoute>
  }
/>

<Route
  path="/admin/attendance"
  element={
    <RoleProtectedRoute allowedRole="admin">
      <Attendance />
    </RoleProtectedRoute>
  }
/>

<Route
  path="/employee/tasks"
  element={
    <RoleProtectedRoute allowedRole="employee">
      <MyTasks />
    </RoleProtectedRoute>
  }
/>

<Route
  path="/employee/attendance"
  element={
    <RoleProtectedRoute allowedRole="employee">
      <MyAttendance />
    </RoleProtectedRoute>
  }
/>

<Route
  path="/employee/profile"
  element={
    <RoleProtectedRoute allowedRole="employee">
      <EmployeeProfile />
    </RoleProtectedRoute>
  }
/>

<Route
  path="/employee/profile"
  element={
    <RoleProtectedRoute allowedRole="employee">
      <Profile />
    </RoleProtectedRoute>
  }
/>
<Route
  path="/admin/profile"
  element={
    <RoleProtectedRoute allowedRole="admin">
      <AdminProfile />
    </RoleProtectedRoute>
  }
/>



      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;