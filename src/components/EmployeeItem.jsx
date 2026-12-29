function EmployeeItem({ employee, editEmployee, deleteEmployee }) {
  return (
    <tr className="border-b border-gray-300 hover:bg-purple-50">
      <td className="p-3 font-medium text-gray-800">{employee.name}</td>
      <td className="p-3">{employee.mobile}</td>
      <td className="p-3">{employee.email}</td>
      <td className="p-3">
        <span className="rounded-full bg-purple-100 px-3 py-1 text-purple-700">
          {employee.department}
        </span>
      </td>
      <td className="p-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => editEmployee(employee)}
            className="rounded-md bg-blue-500 px-3 py-1.5 text-white hover:bg-blue-600"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => deleteEmployee(employee.id)}
            className="rounded-md bg-red-500 px-3 py-1.5 text-white hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

export default EmployeeItem;
