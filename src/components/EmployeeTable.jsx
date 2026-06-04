import { useState } from "react";

export default function EmployeeTable({
  employees,
  onEdit,
  onDelete,
}) {
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleDeleteClick = (empId, empName) => {
    setDeleteConfirm({ id: empId, name: empName });
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      onDelete(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  const cancelDelete = () => {
    setDeleteConfirm(null);
  };

  return (
    <>
      <div className="rounded border border-slate-200 bg-white">
        <div className="divide-y divide-slate-100 md:hidden">
          {employees.map((emp) => (
            <div
              key={emp._id}
              className="p-4"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-slate-950">
                    {emp.name}
                  </h3>

                  <p className="break-all text-sm text-slate-500">
                    {emp.email}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                    emp.status === "Active"
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                      : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  {emp.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Department
                  </p>

                  <p className="text-slate-700">
                    {emp.department || "-"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Designation
                  </p>

                  <p className="text-slate-700">
                    {emp.designation || "-"}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Joining Date
                  </p>

                  <p className="text-slate-700">
                    {emp.joiningDate
                      ? new Date(
                          emp.joiningDate
                        ).toLocaleDateString()
                      : "-"}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    onEdit(emp)
                  }
                  className="rounded border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDeleteClick(emp._id, emp.name)
                  }
                  className="rounded border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="w-[17%] px-4 py-3 font-semibold">
                  Name
                </th>
                <th className="w-[24%] px-4 py-3 font-semibold">
                  Email
                </th>
                <th className="w-[14%] px-4 py-3 font-semibold">
                  Department
                </th>
                <th className="hidden w-[16%] px-4 py-3 font-semibold lg:table-cell">
                  Designation
                </th>
                <th className="w-[12%] px-4 py-3 font-semibold">
                  Status
                </th>
                <th className="hidden w-[13%] px-4 py-3 font-semibold xl:table-cell">
                  Joining Date
                </th>
                <th className="w-[20%] px-4 py-3 text-right font-semibold lg:w-[16%]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-slate-700">
              {employees.map((emp) => (
                <tr
                  key={emp._id}
                  className="hover:bg-slate-50"
                >
                  <td className="truncate px-4 py-4 font-medium text-slate-950">
                    {emp.name}
                  </td>
                  <td className="break-words px-4 py-4 text-slate-600">
                    {emp.email}
                  </td>
                  <td className="truncate px-4 py-4">
                    {emp.department}
                  </td>
                  <td className="hidden truncate px-4 py-4 lg:table-cell">
                    {emp.designation}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        emp.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>

                  <td className="hidden px-4 py-4 text-slate-600 xl:table-cell">
                    {emp.joiningDate
                      ? new Date(
                          emp.joiningDate
                        ).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex flex-wrap justify-end gap-2">
                      <button
                        onClick={() =>
                          onEdit(emp)
                        }
                        className="rounded border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDeleteClick(emp._id, emp.name)
                        }
                        className="rounded border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Centered Modal Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Employee
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete <span className="font-semibold">{deleteConfirm.name}</span>?
            </p>
            <br></br>
            <div className="flex gap-3 justify-end">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
