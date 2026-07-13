import axios from "axios";

const API_URL = "http://localhost:5062/api/Employee";

const getEmployees = async () => {
  return await axios.get(API_URL);
};

const getEmployeeById = async (id) => {
  return await axios.get(`${API_URL}/${id}`);
};

const addEmployee = async (employee) => {
  return await axios.post(API_URL, employee);
};

const updateEmployee = async (employee) => {
  return await axios.put(`${API_URL}/${employee.id}`, employee);
};

const deleteEmployee = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};

const searchEmployee = async (search) => {
  return await axios.get(`${API_URL}/search?search=${search}`);
};

const updateSalary = async (id, salary) => {
  return await axios.put(
    `${API_URL}/salary?id=${id}&salary=${salary}`
  );
};

const EmployeeService = {
  getEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployee,
  updateSalary,
};

export default EmployeeService;