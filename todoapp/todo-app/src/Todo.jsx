import React, { useState } from "react";

const Todo = () => {
  // State to store tasks
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  // Handle input change
  const handleChange = (event) => {
    setTask(event.target.value);
  };

  // Add new task
  const addTask = () => {
    if (task.trim() === "") return; // Prevent empty tasks
    setTasks([...tasks, task]); // Update the task list
    setTask(""); // Clear input
  };

  // Delete task by index
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.container}>
      <h1>Todo List</h1>
      <input
        type="text"
        value={task}
        onChange={handleChange}
        placeholder="Enter a task..."
        style={styles.input}
      />
      <button onClick={addTask} style={styles.addButton}>➕ Add Task</button>

      <ul style={styles.list}>
        {tasks.map((t, index) => (
          <li key={index} style={styles.listItem}>
            {t}
            <button onClick={() => deleteTask(index)} style={styles.deleteButton}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Inline CSS for styling
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  input: {
    fontSize: "18px",
    padding: "8px",
    marginRight: "10px",
  },
  addButton: {
    fontSize: "18px",
    padding: "8px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: "0",
  },
  listItem: {
    fontSize: "20px",
    margin: "10px 0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "300px",
    marginLeft: "auto",
    marginRight: "auto",
    borderBottom: "1px solid #ccc",
    paddingBottom: "5px",
  },
  deleteButton: {
    background: "red",
    color: "white",
    border: "none",
    padding: "5px",
    cursor: "pointer",
  },
};

export default Todo;
