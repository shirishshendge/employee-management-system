import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  mobile: "",
  email: "",
  department: "",
};

function EmployeeForm({ addEmployee, editingEmployee, updateEmployee, cancelEdit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingEmployee) {
      setForm({
        name: editingEmployee.name,
        mobile: editingEmployee.mobile,
        email: editingEmployee.email,
        department: editingEmployee.department,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingEmployee]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.mobile.trim() || !form.email.trim() || !form.department) {
      alert("Please fill in all fields.");
      return;
    }

    if (!/^[0-9]{10,15}$/.test(form.mobile.trim())) {
      alert("Please enter a valid mobile number (10 to 15 digits).");
      return;
    }

    const employeeData = {
      ...form,
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
    };

    if (editingEmployee) {
      updateEmployee({ ...employeeData, id: editingEmployee.id });
    } else {
        addEmployee(employeeData);
    }

    setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 rounded-xl bg-purple-50 p-5">
      <h2 className="mb-4 text-xl font-bold text-purple-700">
        {editingEmployee ? "Edit Employee" : "Add New Employee"}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Employee Name"
          aria-label="Employee name"
          className="w-full rounded-lg border border-gray-400 bg-white p-3 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
        />
        <input
          name="mobile"
          value={form.mobile}
          onChange={handleChange}
          placeholder="Mobile Number"
          aria-label="Mobile number"
          type="tel"
          inputMode="numeric"
          className="w-full rounded-lg border border-gray-400 bg-white p-3 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          aria-label="Email address"
          type="email"
          className="w-full rounded-lg border border-gray-400 bg-white p-3 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
        />
        <select
          name="department"
          value={form.department}
          onChange={handleChange}
          aria-label="Department"
          className="w-full rounded-lg border border-gray-400 bg-white p-3 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
        >
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
        </select>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-lg bg-purple-600 px-6 py-2.5 font-medium text-white transition hover:bg-purple-700"
        >
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>
        {editingEmployee && (
          <button
            type="button"
            onClick={cancelEdit}
            className="rounded-lg bg-gray-500 px-5 py-2.5 font-medium text-white hover:bg-gray-600"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default EmployeeForm;
