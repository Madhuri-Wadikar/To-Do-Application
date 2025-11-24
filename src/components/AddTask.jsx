import React, { useState } from "react";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    const task = {
      title,
      description,
      taskDate,
      userId: user.id
    };

    try {
      const res = await fetch("http://localhost:8081/api/tasks/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
      });

      if (!res.ok) {
        alert("Error: Backend not responding");
        return;
      }

      alert("Task added successfully!");

      setTitle("");
      setDescription("");
      setTaskDate("");
    } catch (err) {
      alert("Cannot connect to backend!");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "400px",
        margin: "0 auto",
        padding: "20px",
        background: "#f0f0f0",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
      }}
    >
      <h3 style={{ textAlign: "center", marginBottom: "15px" }}>Add Task</h3>

      <label>Task Title</label>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label>Task Description</label>
      <textarea
        className="form-control mb-3"
        placeholder="Enter task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      ></textarea>

      <label>Task Date</label>
      <input
        type="date"
        className="form-control mb-3"
        value={taskDate}
        onChange={(e) => setTaskDate(e.target.value)}
        required
      />

      <button className="btn btn-primary w-100" type="submit">
        Add Task
      </button>
    </form>
  );
}
