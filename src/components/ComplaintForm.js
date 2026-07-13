import React, { useState } from "react";
import axios from "axios";

function ComplaintForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Low");
  const [file, setFile] = useState(null);
  const [date, setDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("priority", priority);
    formData.append("date", date);
    if (file) formData.append("file", file);

    const response = await axios.post("http://localhost:9090/api/complaints", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    alert(`Complaint submitted! Tracking ID: ${response.data.trackingId}`);

    setTitle(""); setDescription(""); setCategory(""); setPriority("Low"); setFile(null); setDate("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Submit a Complaint</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />

      <select value={category} onChange={(e) => setCategory(e.target.value)} required>
        <option value="">Select Category</option>
        <option value="Infrastructure">Infrastructure</option>
        <option value="Sanitation">Sanitation</option>
        <option value="Utilities">Utilities</option>
        <option value="Roads">Roads</option>
      </select>

      <select value={priority} onChange={(e) => setPriority(e.target.value)} required>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {/* ✅ Date field */}
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

      <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />

      <button type="submit">Submit</button>
    </form>
  );
}

export default ComplaintForm;
