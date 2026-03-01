import React, { useState } from 'react';
import Navbar from "./components/NavBar"
import TaskInput from "./components/TaskInput"
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div>
      <Navbar />
      <TaskInput addTask={addTask} />
      <TaskList 
        tasks={tasks} 
        toggleTask={toggleTask} 
        deleteTask={deleteTask}/>
    </div>
  )
}
export default App