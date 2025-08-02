'use client';

import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import AllTasks from './AllTasks';
import TaskDetails from './TaskDetails';
import EditTask from './EditTask';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (newTask) => {
    const task = {
      id: Date.now(),
      title: newTask.title || 'New Task',
      description: newTask.description || 'Add description here',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTasks([...tasks, task]);
    return task.id; // Return the ID for navigation
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTask = (id, updatedTask) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              ...updatedTask,
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );
  };

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route 
            path="/" 
            element={
              <AllTasks 
                tasks={tasks} 
                addTask={addTask}
                deleteTask={deleteTask}
              />
            } 
          />
          <Route
            path="/task/:id"
            element={
              <TaskDetails
                tasks={tasks}
                deleteTask={deleteTask}
              />
            }
          />
          <Route
            path="/edit/:id"
            element={
              <EditTask
                tasks={tasks}
                updateTask={updateTask}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;