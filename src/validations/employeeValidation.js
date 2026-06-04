export const EMPLOYEE_DEPARTMENTS = [
  "HR",
  "IT",
  "Finance",
  "Operations",
  "Marketing",
  "Sales",
  "Other",
];

export const EMPLOYEE_STATUSES = [
  "Active",
  "Inactive",
];

const emailPattern =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const datePattern =
  /^\d{4}-\d{2}-\d{2}$/;

export const validateEmployeeForm = (values) => {
  const errors = {};

  if (!values.name?.trim()) {
    errors.name = "Name is required";
  }

  if (!values.email?.trim()) {
    errors.email = "Email is required";
  } else if (
    !emailPattern.test(values.email)
  ) {
    errors.email = "Enter a valid email";
  }

  if (!values.department) {
    errors.department =
      "Department is required";
  } else if (
    !EMPLOYEE_DEPARTMENTS.includes(
      values.department
    )
  ) {
    errors.department =
      "Select a valid department";
  }

  if (!values.designation?.trim()) {
    errors.designation =
      "Designation is required";
  }

  if (!values.joiningDate) {
    errors.joiningDate =
      "Joining date is required";
  } else if (
    !datePattern.test(values.joiningDate)
  ) {
    errors.joiningDate =
      "Use date format YYYY-MM-DD";
  }

  if (!values.status) {
    errors.status = "Status is required";
  } else if (
    !EMPLOYEE_STATUSES.includes(values.status)
  ) {
    errors.status = "Select a valid status";
  }

  return errors;
};
