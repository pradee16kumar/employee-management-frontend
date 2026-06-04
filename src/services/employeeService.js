import axiosInstance from "../api/axiosInstance";

export const getEmployees = async (filters = {}) => {
  const response = await axiosInstance.get("/employees", {
    params: filters,
  });
  return response.data;
};

export const createEmployee = async (data) => {
  const response = await axiosInstance.post("/employees", data);
  return response.data;
};

export const updateEmployee = async (id, data) => {
  const response = await axiosInstance.put(`/employees/${id}`, data);
  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await axiosInstance.delete(`/employees/${id}`);
  return response.data;
};