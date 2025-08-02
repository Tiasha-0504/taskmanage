'use client';

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskList from './TaskList';

function AllTasks({ tasks, addTask, deleteTask }) {
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '' });

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTask.title.trim()) {
      const newTaskId = addTask(newTask);
      setNewTask({ title: '', description: '' });
      setIsCreating(false);
      navigate(`/task/${newTaskId}`);
    }
  };

  return (
    <div className="all-tasks">
      <h1>Task Manager</h1>
      
      {isCreating ? (
        <div className="new-task-form">
          <form onSubmit={handleAddTask}>
            <input
              type="text"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              placeholder="Task Title"
              autoFocus
            />
            <textarea
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              placeholder="Task Description"
            />
            <div className="form-buttons">
              <button type="submit">Save</button>
              <button 
                type="button" 
                onClick={() => setIsCreating(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsCreating(true)}
          className="add-task-btn"
        >
          + Add Task
        </button>
      )}

      <TaskList 
        tasks={tasks} 
        deleteTask={deleteTask}
      />
    </div>
  );
}

export default AllTasks;