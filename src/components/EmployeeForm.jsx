import { useState, useEffect } from "react";

import {
  useEmployeeFormValidation,
} from "../hooks/useEmployeeFormValidation";

import {
  EMPLOYEE_DEPARTMENTS,
} from "../validations/employeeValidation";

const ErrorMessage = ({ message }) =>
  message ? (
    <p className="text-red-600 text-sm -mt-2 mb-3 text-left">
      {message}
    </p>
  ) : null;

const formatDateForPicker = (date) => {
  if (!date) {
    return "";
  }

  return String(date).split("T")[0];
};

export default function EmployeeForm({
  onSubmit,
  employee,
  onClose,
}) {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      department: "",
      designation: "",
      status: "Active",
      joiningDate: "",
    });

  const {
    errors,
    validate,
    clearFieldError,
  } = useEmployeeFormValidation();

  useEffect(() => {
    if (employee) {
      setFormData({
        ...employee,
        joiningDate:
          formatDateForPicker(
            employee.joiningDate
          ),
      });
    }
  }, [employee]);

  const handleChange = (e) => {
    clearFieldError(e.target.name);

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate(formData)) {
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded w-[500px]"
      >
        <h2 className="text-xl font-bold mb-4">
          {employee
            ? "Edit Employee"
            : "Add Employee"}
        </h2>

        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />
        <ErrorMessage
          message={errors.name}
        />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />
        <ErrorMessage
          message={errors.email}
        />

        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        >
          <option value="">
            Select Department
          </option>

          {EMPLOYEE_DEPARTMENTS.map(
            (department) => (
              <option
                key={department}
                value={department}
              >
                {department}
              </option>
            )
          )}
        </select>
        <ErrorMessage
          message={errors.department}
        />

        <input
          name="designation"
          placeholder="Designation"
          value={formData.designation}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />
        <ErrorMessage
          message={errors.designation}
        />

        <input
          type="date"
          name="joiningDate"
          max={
            new Date()
              .toISOString()
              .split("T")[0]
          }
          value={
            formatDateForPicker(
              formData.joiningDate
            )
          }
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />
        <ErrorMessage
          message={errors.joiningDate}
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-2 w-full mb-4 rounded"
        >
          <option value="Active">
            Active
          </option>

          <option value="Inactive">
            Inactive
          </option>
        </select>
        <ErrorMessage
          message={errors.status}
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>

          <button
            type="button"
            onClick={onClose}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
