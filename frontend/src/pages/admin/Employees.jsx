// import { useEffect, useState } from "react";
// import DashboardLayout from "../../layouts/DashboardLayout";
// import EmployeeTable from "../../components/employee/EmployeeTable";
// import { getEmployees,  deleteEmployee,} from "../../api/employeeApi";
// import { FaPlus, FaSearch } from "react-icons/fa";
// import EmployeeModal from "../../components/employee/EmployeeModal";
// import { toast } from "react-toastify";

// function Employees() {
//   const [employees, setEmployees] = useState([]);
//   const [search, setSearch] = useState("");

//   const [page, setPage] = useState(1);

//   const [totalPages, setTotalPages] = useState(1);

//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [editingEmployee, setEditingEmployee] = useState(null);

//   useEffect(() => {
//     fetchEmployees();
//   }, [page, search]);

//   const fetchEmployees = async () => {
//     try {
//       setLoading(true);

//       const data = await getEmployees(search, page);

//       setEmployees(data.employees);
//       setTotalPages(data.totalPages);

//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (employee) => {

//     const confirmDelete = window.confirm(
//       `Are you sure you want to delete ${employee.name}?`
//     );
  
//     if (!confirmDelete) return;
  
//     try {
  
//       await deleteEmployee(employee._id);
  
//       toast.success("Employee deleted successfully");
  
//       fetchEmployees();
  
//     } catch (error) {
  
//       toast.error(
//         error.response?.data?.message ||
//         "Failed to delete employee"
//       );
  
//     }
  
//   };

//   return (
//     <DashboardLayout>
//       <div className="flex justify-between items-center mb-8">

//   <div>
//     <h1 className="text-3xl font-bold">
//       Employees
//     </h1>

//     <p className="text-gray-500">
//       Manage all employees
//     </p>
//   </div>

//   <button
//   onClick={() => {
//     setEditingEmployee(null);
//     setShowModal(true);
//   }}
//   className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2"
// >
//   <FaPlus />
//   Add Employee
// </button>

// </div>

// <div className="relative mb-6">

//   <FaSearch className="absolute left-4 top-4 text-gray-400" />

//   <input
//     type="text"
//     placeholder="Search employee..."
//     value={search}
//     onChange={(e) => {
//       setSearch(e.target.value);
//       setPage(1);
//     }}
//     className="w-full md:w-96 border rounded-lg pl-12 pr-4 py-3"
//   />

// </div>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <EmployeeTable
//   employees={employees}
//   onEdit={(employee) => {
//     setEditingEmployee(employee);
//     setShowModal(true);
//   }}
//   onDelete={handleDelete}
// />
//       )}

//       <div className="flex justify-center gap-4 mt-8">

//         <button
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}
//           className="bg-slate-900 text-white px-4 py-2 rounded disabled:opacity-50"
//         >
//           Previous
//         </button>

//         <span className="font-semibold mt-2">
//           Page {page} of {totalPages}
//         </span>

//         <button
//           disabled={page === totalPages}
//           onClick={() => setPage(page + 1)}
//           className="bg-slate-900 text-white px-4 py-2 rounded disabled:opacity-50"
//         >
//           Next
//         </button>

//       </div>
//       {showModal && (
//  <EmployeeModal
//  employee={editingEmployee}
//  onClose={() => {
//    setShowModal(false);
//    setEditingEmployee(null);
//  }}
//  onEmployeeAdded={fetchEmployees}
// />
// )}

//     </DashboardLayout>
//   );
// }

// export default Employees;

import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import EmployeeTable from "../../components/employee/EmployeeTable";
import { getEmployees,  deleteEmployee,} from "../../api/employeeApi";
import { FaPlus, FaSearch } from "react-icons/fa";
import EmployeeModal from "../../components/employee/EmployeeModal";
import { toast } from "react-toastify";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, [page, search]);

  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const data = await getEmployees(search, page);

      setEmployees(data.employees);
      setTotalPages(data.totalPages);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (employee) => {

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${employee.name}?`
    );
  
    if (!confirmDelete) return;
  
    try {
  
      await deleteEmployee(employee._id);
  
      toast.success("Employee deleted successfully");
  
      fetchEmployees();
  
    } catch (error) {
  
      toast.error(
        error.response?.data?.message ||
        "Failed to delete employee"
      );
  
    }
  
  };

  return (
    <DashboardLayout>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">

        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Employees
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage all employees
          </p>
        </div>

        <button
          onClick={() => {
            setEditingEmployee(null);
            setShowModal(true);
          }}
          className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm transition-colors"
        >
          <FaPlus className="text-xs" />
          Add Employee
        </button>

      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full border border-gray-200 rounded-lg pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-shadow"
          />
        </div>

        {!loading && (
          <p className="text-sm text-gray-400">
            {employees.length} {employees.length === 1 ? "result" : "results"}
          </p>
        )}

      </div>

      {loading ? (

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="h-10 bg-gray-100 rounded"></div>
            <div className="h-10 bg-gray-100 rounded"></div>
            <div className="h-10 bg-gray-100 rounded"></div>
          </div>
        </div>

      ) : employees.length === 0 ? (

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <FaSearch className="text-gray-400" />
          </div>
          <p className="text-gray-600 font-medium">No employees found</p>
          <p className="text-gray-400 text-sm mt-1">
            Try adjusting your search or add a new employee.
          </p>
        </div>

      ) : (

        <EmployeeTable
          employees={employees}
          onEdit={(employee) => {
            setEditingEmployee(employee);
            setShowModal(true);
          }}
          onDelete={handleDelete}
        />

      )}

      {!loading && employees.length > 0 && (

        <div className="flex justify-center items-center gap-4 mt-8">

          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="bg-white border border-gray-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>

          <span className="text-sm font-medium text-gray-500">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="bg-white border border-gray-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>

        </div>

      )}

      {showModal && (
        <EmployeeModal
          employee={editingEmployee}
          onClose={() => {
            setShowModal(false);
            setEditingEmployee(null);
          }}
          onEmployeeAdded={fetchEmployees}
        />
      )}

    </DashboardLayout>
  );
}

export default Employees;