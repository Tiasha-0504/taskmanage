'use client';

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function TaskDetails({ tasks, deleteTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === parseInt(id));

  if (!task) return <div>Task not found</div>;

  return (
    <div className="task-details">
      <div className="task-header">
        <h2>{task.title}</h2>
      </div>
      <div className="task-body">
        <p className="description">{task.description}</p>
        <div className="timestamps">
          <p>Created: {new Date(task.createdAt).toLocaleString()}</p>
          <p>Updated: {new Date(task.updatedAt).toLocaleString()}</p>
        </div>
      </div>
      <div className="task-actions">
        <button 
          onClick={() => navigate(`/edit/${task.id}`)}
          className="edit-btn"
        >
          Edit
        </button>
        <button 
          onClick={() => {
            deleteTask(task.id);
            navigate('/');
          }}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskDetails;