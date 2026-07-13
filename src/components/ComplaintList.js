import React, { useEffect, useState } from "react";
import axios from "axios";
import AnalyticsDashboard from "./AnalyticsDashboard";
import "./ComplaintList.css";

function ComplaintList() {
  const [complaints, setComplaints] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    const res = await axios.get("http://localhost:9090/api/complaints");
    setComplaints(res.data);
  };

  const handleUpdate = async (id, status) => {
    await axios.put(`http://localhost:9090/api/complaints/${id}?status=${status}`);
    fetchComplaints();
  };

  const filteredComplaints = complaints.filter(c =>
    (filterCategory ? c.category === filterCategory : true) &&
    (filterStatus ? c.status === filterStatus : true)
  );

  return (
    <div>
      <h2>Complaints Dashboard</h2>

      <div style={{ marginBottom: "20px" }}>
        <select onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Sanitation">Sanitation</option>
          <option value="Utilities">Utilities</option>
          <option value="Roads">Roads</option>
        </select>

        <select onChange={(e) => setFilterStatus(e.target.value)} style={{ marginLeft: "10px" }}>
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {/* ✅ Table format */}
      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#f2f2f2" }}>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Category</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredComplaints.map((c) => (
            <tr key={c.id}>
              <td>{c.title}</td>
              <td>{c.description}</td>
              <td>{c.category}</td>
              <td>{c.status}</td>
              <td>{c.priority}</td>
              <td>{c.date}</td>
              <td>
                <button onClick={() => handleUpdate(c.id, "In Progress")}>In Progress</button>
                <button onClick={() => handleUpdate(c.id, "Resolved")} style={{ marginLeft: "5px" }}>Resolved</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <AnalyticsDashboard complaints={complaints} />
    </div>
  );
}

export default ComplaintList;
