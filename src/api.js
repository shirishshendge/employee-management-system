
```jsx
import axios from "axios";

const API = axios.create({
  baseURL: "https://employee-management-backend-production-2be254dc.up.railway.app/api"
});

export const getEmployees = () => API.get("/employees");

export const addEmployee = (employee) =>
  API.post("/employees", employee);

export const updateEmployee = (id, employee) =>
  API.put(`/employees/${id}`, employee);

export const deleteEmployee = (id) =>
  API.delete(`/employees/${id}`);

export default API;
```