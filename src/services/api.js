import axios from "axios";

const API_BASE = "http://localhost:9090/api/complaints";

export const createComplaint = (complaint) =>
  axios.post(API_BASE, complaint);

export const getComplaints = () =>
  axios.get(API_BASE);

export const updateComplaintStatus = (id, status) =>
  axios.put(`${API_BASE}/${id}?status=${status}`);
