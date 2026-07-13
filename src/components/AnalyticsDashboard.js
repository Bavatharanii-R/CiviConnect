import React from "react";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

function AnalyticsDashboard({ complaints }) {
  // Category counts
  const categories = ["Infrastructure", "Sanitation", "Utilities", "Roads"];
  const categoryCounts = categories.map(cat => complaints.filter(c => c.category === cat).length);

  // Status counts
  const statuses = ["Pending", "In Progress", "Resolved"];
  const statusCounts = statuses.map(st => complaints.filter(c => c.status === st).length);

  // Priority counts
  const priorities = ["Low", "Medium", "High"];
  const priorityCounts = priorities.map(p => complaints.filter(c => c.priority === p).length);

  // Bar chart for categories
  const categoryData = {
    labels: categories,
    datasets: [
      {
        label: "Complaints by Category",
        data: categoryCounts,
        backgroundColor: ["orange", "green", "blue", "purple"]
      }
    ]
  };

  // Bar chart for statuses
  const statusData = {
    labels: statuses,
    datasets: [
      {
        label: "Complaints by Status",
        data: statusCounts,
        backgroundColor: ["red", "yellow", "teal"]
      }
    ]
  };

  // Pie chart for priorities
  const priorityData = {
    labels: priorities,
    datasets: [
      {
        label: "Complaints by Priority",
        data: priorityCounts,
        backgroundColor: ["lightgreen", "orange", "red"]
      }
    ]
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Analytics Dashboard</h3>
      <div style={{ width: "600px", margin: "auto" }}>
        <Bar data={categoryData} />
      </div>
      <div style={{ width: "600px", margin: "auto", marginTop: "30px" }}>
        <Bar data={statusData} />
      </div>
      <div style={{ width: "400px", margin: "auto", marginTop: "30px" }}>
        <Pie data={priorityData} />
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
