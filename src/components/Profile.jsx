import React, { useEffect, useState } from "react";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [allTasks, setAllTasks] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [dates, setDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTask, setEditingTask] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(true);


  if (!user) return <div>Please log in first to access the dashboard.</div>;

 
  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:8081/api/tasks/user/${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch tasks");
        return res.json();
      })
      .then((data) => setAllTasks(data))
      .catch((err) => {
        console.error(err);
        setAllTasks([]);
      })
      .finally(() => setLoading(false));
  }, [user.id]);

  useEffect(() => {
    console.log("selectedDate:", selectedDate);
    console.log("allTasks:", allTasks);
  
    const filtered = allTasks.filter(
      (task) => task.taskDate?.split("T")[0] === selectedDate
    );
    
    console.log("filtered:", filtered);
  
    setTasks(filtered);
  }, [allTasks, selectedDate]);
  
  

  
  const handleAddTask = () => {
    if (!newTask.title || !newTask.description) return;
    const taskToAdd = { ...newTask, userId: user.id, taskDate: selectedDate };
    fetch("http://localhost:8081/api/tasks/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskToAdd),
    })
      .then((res) => res.json())
      .then((task) => setAllTasks([...allTasks, task]))
      .catch((err) => console.error(err));
    setNewTask({ title: "", description: "" });
  };


  const handleDelete = (id) => {
    fetch(`http://localhost:8081/api/tasks/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Delete failed");
        setAllTasks(allTasks.filter((t) => t.id !== id));
      })
      .catch((err) => console.error(err));
  };

  
  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditingTask({ title: task.title, description: task.description });
  };


  const cancelEditing = () => {
    setEditingTaskId(null);
    setEditingTask({ title: "", description: "" });
  };

  
  const saveEditing = (id) => {
    fetch(`http://localhost:8081/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingTask),
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setAllTasks(allTasks.map((t) => (t.id === id ? updatedTask : t)));
        cancelEditing();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h2 className="mb-3">Dashboard</h2>
      <label style={{ fontWeight: "bold" }}>Select Date</label>
<input
  type="date"
  value={selectedDate}
  onChange={(e) => setSelectedDate(e.target.value)}
  style={{
    padding: "10px",
    marginBottom: "20px",
    width: "200px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  }}
/>


     
      <div style={{ display: "flex", marginBottom: "20px", gap: "10px" }}>
        <input
          type="text"
          placeholder="Title"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          style={{ flex: 1, padding: "5px" }}
        />
        <input
          type="text"
          placeholder="Description"
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          style={{ flex: 2, padding: "5px" }}
        />
        <button onClick={handleAddTask} style={{ padding: "5px 10px" }}>
          Add
        </button>
      </div>

      <hr />

    
      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks for this date.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((task) => (
            <li
              key={task.id}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "10px",
                gap: "10px",
              }}
            >
              {editingTaskId === task.id ? (
                <>
                  <input
                    type="text"
                    value={editingTask.title}
                    onChange={(e) =>
                      setEditingTask({ ...editingTask, title: e.target.value })
                    }
                    style={{ flex: 1, padding: "5px" }}
                  />
                  <input
                    type="text"
                    value={editingTask.description}
                    onChange={(e) =>
                      setEditingTask({ ...editingTask, description: e.target.value })
                    }
                    style={{ flex: 2, padding: "5px" }}
                  />
                  <button onClick={() => saveEditing(task.id)}>Save</button>
                  <button onClick={cancelEditing}>Cancel</button>
                </>
              ) : (
                <>
                <div style={{ flex: 1 }}>
                  <strong>{task.title}</strong>: {task.description}
                  <br />
                  <span style={{ fontSize: "14px", color: "gray" }}>
                    📅 {task.taskDate}
                  </span>
                </div>
              
                <button onClick={() => startEditing(task)}>Edit</button>
                <button onClick={() => handleDelete(task.id)}>Delete</button>
              </>
              
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
