import React, { useState } from "react";
import AddTask from "../components/AddTask";
import TaskHistory from "../components/TaskHistory";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (newTask) => {
    setTasks((prev) => [...prev, newTask]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <AddTask onAdd={handleAddTask} />
      <TaskHistory tasks={tasks} />
    </div>
  );
}
