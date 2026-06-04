import { useState } from "react";

import {
  validateEmployeeForm,
} from "../validations/employeeValidation";

export const useEmployeeFormValidation = () => {
  const [errors, setErrors] = useState({});

  const validate = (values) => {
    const nextErrors =
      validateEmployeeForm(values);

    setErrors(nextErrors);

    return (
      Object.keys(nextErrors).length === 0
    );
  };

  const clearFieldError = (fieldName) => {
    setErrors((currentErrors) => {
      if (!currentErrors[fieldName]) {
        return currentErrors;
      }

      const nextErrors = {
        ...currentErrors,
      };

      delete nextErrors[fieldName];

      return nextErrors;
    });
  };

  return {
    errors,
    validate,
    clearFieldError,
  };
};
