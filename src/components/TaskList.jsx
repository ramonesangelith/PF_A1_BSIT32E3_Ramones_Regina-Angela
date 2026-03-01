import React from 'react';

function TaskList({ tasks, toggleTask, deleteTask }) {
  if (tasks.length === 0) return <p>No KitKat, no flavour! Hmph!</p>;

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map((task) => (
        <li 
          key={task.id} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            marginBottom: '10px',
          }}
        >
          <input 
            type="checkbox" 
            checked={task.completed} 
            onChange={() => toggleTask(task.id)} 
          />
          <span style={{ flexGrow: 1, margin: '0 10px' }}>
            {task.text}
          </span>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;