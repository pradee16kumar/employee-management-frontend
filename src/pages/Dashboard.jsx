import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeForm from "../components/EmployeeForm";
import Analytics from "../components/Analytics";

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/employeeService";

import { getDashboardAnalytics } from "../services/analyticsService";
import {
  EMPLOYEE_DEPARTMENTS,
} from "../validations/employeeValidation";

const getResponseData = (response) =>
  response.data?.data ||
  response.data ||
  {};

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.message ||
  "Something went wrong";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  const [loading, setLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Search & Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [status, setStatus] =
    useState("");

  // Pagination
  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const response =
        await getEmployees({
          search: debouncedSearch,
          department,
          status,
          page,
          limit: 5,
        });

      const data =
        getResponseData(response);

      setEmployees(
        data.employees || []
      );

      setTotalPages(
        data.totalPages || 1
      );
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to load employees"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch Analytics
  const fetchAnalytics =
    async () => {
      try {
        const response =
          await getDashboardAnalytics();

        setAnalytics(
          getResponseData(response)
        );
      } catch (error) {
        console.error(error);
      }
    };

  // Load Data
  useEffect(() => {
    fetchEmployees();
  }, [
    debouncedSearch,
    department,
    status,
    page,
  ]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // Create / Update
  const handleCreateOrUpdate =
    async (data) => {
      try {
        if (selectedEmployee) {
          await toast.promise(
            updateEmployee(
              selectedEmployee._id,
              data
            ),
            {
              loading: "Updating employee...",
              success: "Employee updated",
              error: (error) =>
                getErrorMessage(error),
            }
          );
        } else {
          await toast.promise(
            createEmployee(
              data
            ),
            {
              loading: "Creating employee...",
              success: "Employee created",
              error: (error) =>
                getErrorMessage(error),
            }
          );
        }

        setShowForm(false);
        setSelectedEmployee(
          null
        );

        fetchEmployees();
        fetchAnalytics();
      } catch (error) {
        console.error(error);
      }
    };

  // Delete
  const handleDelete =
    async (id) => {
      try {
        const confirmDelete =
          window.confirm(
            "Are you sure you want to delete this employee?"
          );

        if (!confirmDelete)
          return;

        await deleteEmployee(id);

        toast.success(
          "Employee Deleted"
        );

        fetchEmployees();
        fetchAnalytics();
      } catch (error) {
        console.error(error);

        toast.error(
          "Delete Failed"
        );
      }
    };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-50 text-left">
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-1 text-sm font-medium text-blue-600">
                Dashboard
              </p>

              <h1 className="mb-0 text-2xl font-semibold text-slate-950 sm:text-3xl">
                Employee Management
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Manage employee records, filters, and team analytics.
              </p>
            </div>

            <button
              onClick={() => {
                setSelectedEmployee(
                  null
                );

                setShowForm(true);
              }}
              className="inline-flex items-center justify-center rounded bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Add Employee
            </button>
          </div>

          {analytics && (
            <Analytics
              analytics={analytics}
            />
          )}

          <section className="mt-6 rounded border border-slate-200 bg-white p-4">
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="mb-0 text-base font-semibold text-slate-950">
                  Employee Directory
                </h2>

                <p className="text-sm text-slate-500">
                  Search and filter employee records.
                </p>
              </div>

              <p className="text-sm text-slate-500">
                {employees.length} records shown
              </p>
            </div>

            <div className="mb-5 grid gap-3 md:grid-cols-[minmax(220px,1fr)_220px_180px]">
              <input
                type="text"
                placeholder="Search by name or email"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full rounded border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <select
                value={department}
                onChange={(e) =>
                  setDepartment(
                    e.target.value
                  )
                }
                className="w-full rounded border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">
                  All Departments
                </option>

                {EMPLOYEE_DEPARTMENTS.map(
                  (departmentOption) => (
                    <option
                      key={departmentOption}
                      value={departmentOption}
                    >
                      {departmentOption}
                    </option>
                  )
                )}
              </select>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value
                  )
                }
                className="w-full rounded border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">
                  All Status
                </option>

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>
              </select>
            </div>

            {loading ? (
              <div className="rounded border border-dashed border-slate-300 bg-slate-50 py-12 text-center text-sm text-slate-500">
                Loading employees...
              </div>
            ) : employees.length === 0 ? (
              <div className="rounded border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
                <h3 className="text-base font-semibold text-slate-900">
                  No employees found
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Try adjusting your search or filters.
                </p>
              </div>
            ) : (
              <EmployeeTable
                employees={employees}
                onEdit={(employee) => {
                  setSelectedEmployee(
                    employee
                  );

                  setShowForm(true);
                }}
                onDelete={
                  handleDelete
                }
              />
            )}

          {totalPages > 1 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                disabled={
                  page === 1
                }
                onClick={() =>
                  setPage(
                    page - 1
                  )
                }
                className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Prev
              </button>

              <div className="flex flex-wrap justify-center gap-2">
                {Array.from(
                  {
                    length:
                      totalPages,
                  },
                  (_, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        setPage(
                          index + 1
                        )
                      }
                      className={`h-9 min-w-9 rounded px-3 text-sm font-medium ${
                        page ===
                        index + 1
                          ? "bg-blue-600 text-white"
                          : "border border-slate-300 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {index + 1}
                    </button>
                  )
                )}
              </div>

              <button
                disabled={
                  page ===
                  totalPages
                }
                onClick={() =>
                  setPage(
                    page + 1
                  )
                }
                className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
          </section>

          {showForm && (
            <EmployeeForm
              employee={
                selectedEmployee
              }
              onSubmit={
                handleCreateOrUpdate
              }
              onClose={() =>
                setShowForm(false)
              }
            />
          )}
        </main>
      </div>
    </>
  );
}
