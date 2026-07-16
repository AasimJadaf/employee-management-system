// import api from "./axios";

// export const getEmployees = async (
//   search = "",
//   page = 1,
//   limit = 10
// ) => {
//   const response = await api.get(
//     `/employees?search=${search}&page=${page}&limit=${limit}`
//   );

//   return response.data;
// };

import api from "./axios";

// Get Employees
export const getEmployees = async (
  search = "",
  page = 1,
  limit = 10
) => {
  const response = await api.get(
    `/employees?search=${search}&page=${page}&limit=${limit}`
  );

  return response.data;
};

// Create Employee
export const createEmployee = async (employeeData) => {
  const response = await api.post(
    "/employees",
    employeeData
  );

  return response.data;
};

// Update Employee
export const updateEmployee = async (
  id,
  employeeData
) => {
  const response = await api.put(
    `/employees/${id}`,
    employeeData
  );

  return response.data;
};

// Delete Employee
export const deleteEmployee = async (id) => {
  const response = await api.delete(
    `/employees/${id}`
  );

  return response.data;

  
};

export const getEmployeeList = async () => {
  const response = await api.get("/employees?limit=1000");
  return response.data;
};