
import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams
} from "react-router-dom";

import EmployeeForm from "./components/EmployeeForm.jsx";
import EmployeeList from "./components/EmployeeList.jsx";

import {
  getEmployees,
  addEmployee as createEmployee,
  updateEmployee as editEmployee,
  deleteEmployee as removeEmployee
} from "./api.js";

// SIDEBAR AND DASHBOARD LAYOUT
function DashboardLayout({ children }) {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: "⌂" },
    { name: "Employees", path: "/employees", icon: "♙" },
    { name: "Add Employee", path: "/employees/add", icon: "+" },
    { name: "Reports", path: "/reports", icon: "▤" },
    { name: "Settings", path: "/settings", icon: "⚙" }
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">

      <aside className="w-64 shrink-0 bg-slate-900 p-5 text-white">
        <h1 className="mb-10 text-xl font-bold text-purple-300">
          EMS Dashboard
        </h1>

        <nav className="space-y-3">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-purple-600 text-white"
                    : "text-slate-300 hover:bg-slate-700 hover:text-white"
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">

        <header className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-800">
            Employee Management System
          </h2>

          <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">
            Admin
          </span>
        </header>

        <main className="p-6 md:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}

// HOME DASHBOARD PAGE
function HomePage({ employees }) {
  const departments = new Set(
    employees.map((employee) => employee.department).filter(Boolean)
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">
        Dashboard Overview
      </h1>

      <p className="mt-2 text-slate-500">
        Welcome to your Employee Management System.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total Employees</p>
          <h2 className="mt-3 text-4xl font-bold text-purple-600">
            {employees.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total Departments</p>
          <h2 className="mt-3 text-4xl font-bold text-blue-600">
            {departments.size}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">System Status</p>
          <h2 className="mt-3 text-2xl font-bold text-green-600">
            Connected
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Employee data loaded from backend
          </p>
        </div>

      </div>

      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-800">
          Quick Actions
        </h2>

        <div className="mt-5 flex flex-wrap gap-4">

          <NavLink
            to="/employees"
            className="rounded-lg bg-purple-600 px-5 py-3 text-white transition hover:bg-purple-700"
          >
            View Employees
          </NavLink>

          <NavLink
            to="/employees/add"
            className="rounded-lg bg-green-600 px-5 py-3 text-white transition hover:bg-green-700"
          >
            + Add Employee
          </NavLink>

        </div>
      </div>
    </div>
  );
}

// EMPLOYEE LIST PAGE
function EmployeesPage({ employees, onEdit, onDelete }) {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">
        Employee List
      </h1>

      <EmployeeList
        employees={employees}
        editEmployee={onEdit}
        deleteEmployee={onDelete}
      />
    </div>
  );
}

// ADD EMPLOYEE PAGE
function AddEmployeePage({ addEmployee }) {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">
        Add New Employee
      </h1>

      <EmployeeForm
        addEmployee={addEmployee}
        editingEmployee={null}
        updateEmployee={() => {}}
        cancelEdit={() => navigate("/employees")}
      />
    </div>
  );
}

// EDIT EMPLOYEE PAGE
function EditEmployeePage({ employees, updateEmployee }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const employee = employees.find(
    (item) => String(item.id) === id
  );

  if (!employee) {
    return (
      <div className="rounded-xl bg-white p-6">
        Employee not found.

        <button
          onClick={() => navigate("/employees")}
          className="ml-3 text-purple-600 underline"
        >
          Back to employees
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">
        Edit Employee
      </h1>

      <EmployeeForm
        addEmployee={() => {}}
        editingEmployee={employee}
        updateEmployee={updateEmployee}
        cancelEdit={() => navigate("/employees")}
      />
    </div>
  );
}

// REPORTS AND SETTINGS PLACEHOLDER
function PlaceholderPage({ title }) {
  return (
    <div className="rounded-xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-slate-800">
        {title}
      </h1>

      <p className="mt-3 text-slate-500">
        This page will be developed in the next stage.
      </p>
    </div>
  );
}

// MAIN APPLICATION
function AppContent() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  // FETCH EMPLOYEES
  useEffect(() => {
    getEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error("Error fetching employees:", error);
        alert("Could not connect to the backend.");
      });
  }, []);

  // ADD EMPLOYEE
  async function addEmployee(employee) {
    try {
      const response = await createEmployee(employee);

      setEmployees((current) => [
        ...current,
        response.data
      ]);

      alert("Employee added successfully!");

      navigate("/employees");

    } catch (error) {
      console.error("Error adding employee:", error);
      alert("Could not add employee.");
    }
  }

  // UPDATE EMPLOYEE
  async function updateEmployee(updatedEmployee) {
    try {
      const response = await editEmployee(
        updatedEmployee.id,
        updatedEmployee
      );

      setEmployees((current) =>
        current.map((item) =>
          item.id === updatedEmployee.id
            ? response.data
            : item
        )
      );

      alert("Employee updated successfully!");

      navigate("/employees");

    } catch (error) {
      console.error("Error updating employee:", error);
      alert("Could not update employee.");
    }
  }

  // DELETE EMPLOYEE
  async function deleteEmployee(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      await removeEmployee(id);

      setEmployees((current) =>
        current.filter((item) => item.id !== id)
      );

      alert("Employee deleted successfully!");

    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Could not delete employee.");
    }
  }

  // NAVIGATE TO EDIT PAGE
  function navigateEdit(employee) {
    navigate(`/employees/edit/${employee.id}`);
  }

  return (
    <DashboardLayout>
      <Routes>

        <Route
          path="/"
          element={<HomePage employees={employees} />}
        />

        <Route
          path="/employees"
          element={
            <EmployeesPage
              employees={employees}
              onEdit={navigateEdit}
              onDelete={deleteEmployee}
            />
          }
        />

        <Route
          path="/employees/add"
          element={
            <AddEmployeePage addEmployee={addEmployee} />
          }
        />

        <Route
          path="/employees/edit/:id"
          element={
            <EditEmployeePage
              employees={employees}
              updateEmployee={updateEmployee}
            />
          }
        />

        <Route
          path="/reports"
          element={<PlaceholderPage title="Reports" />}
        />

        <Route
          path="/settings"
          element={<PlaceholderPage title="Settings" />}
        />

        <Route
          path="*"
          element={<PlaceholderPage title="Page Not Found" />}
        />

      </Routes>
    </DashboardLayout>
  );
}

// APP ENTRY COMPONENT
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
