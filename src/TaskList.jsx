'use client';

import React from 'react';
import { useNavigate } from 'react-router-dom';

function TaskList({ tasks, deleteTask }) {
  const navigate = useNavigate();

  const handleDelete = (e, taskId) => {
    e.stopPropagation(); // Prevent navigation when clicking delete
    deleteTask(taskId);
  };

  const handleEdit = (e, taskId) => {
    e.stopPropagation(); // Prevent navigation when clicking edit
    navigate(`/edit/${taskId}`);
  };

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div 
          key={task.id} 
          className="task-item"
          onClick={() => navigate(`/task/${task.id}`)}
        >
          <div className="task-content">
            <h3>{task.title}</h3>
          </div>
          <div className="task-actions">
            <button 
              onClick={(e) => handleEdit(e, task.id)}
              className="edit-btn"
            >
              Edit
            </button>
            <button 
              onClick={(e) => handleDelete(e, task.id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;