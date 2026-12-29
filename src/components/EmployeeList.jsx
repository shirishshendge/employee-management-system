import EmployeeItem from "./EmployeeItem.jsx";

function EmployeeList({ employees, editEmployee, deleteEmployee }) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-gray-700">
        Employee Records ({employees.length})
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
          <thead className="bg-purple-600 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">Email</th>
              <th className="p-3">Department</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-400">
                  No employees added yet. Use the form above to add an employee.
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <EmployeeItem
                  key={employee.id}
                  employee={employee}
                  editEmployee={editEmployee}
                  deleteEmployee={deleteEmployee}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default EmployeeList;
