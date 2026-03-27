import React, { useState, useEffect } from 'react';
import './DayTasks.css';

const DayTasks = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // A mock local storage format for demo purposes, keyed by YYYY-MM-DD
  const [tasksByDate, setTasksByDate] = useState({});
  const [newTaskText, setNewTaskText] = useState('');

  const dateString = selectedDate.toLocaleDateString('en-CA'); // YYYY-MM-DD format logically
  
  // Format dates for display
  const displayDate = selectedDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  
  const isToday = new Date().toLocaleDateString() === selectedDate.toLocaleDateString();

  const handlePrevDay = () => {
    const prev = new Date(selectedDate);
    prev.setDate(prev.getDate() - 1);
    setSelectedDate(prev);
  };

  const handleNextDay = () => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + 1);
    setSelectedDate(next);
  };

  const currentTasks = tasksByDate[dateString] || [];

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;

    const newTask = {
      id: Date.now(),
      text: newTaskText,
      completed: false
    };

    setTasksByDate({
      ...tasksByDate,
      [dateString]: [...currentTasks, newTask]
    });
    setNewTaskText('');
  };

  const toggleTask = (taskId) => {
    setTasksByDate({
      ...tasksByDate,
      [dateString]: currentTasks.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    });
  };

  const deleteTask = (taskId) => {
    setTasksByDate({
      ...tasksByDate,
      [dateString]: currentTasks.filter(task => task.id !== taskId)
    });
  };

  return (
    <div className="day-tasks-container">
      <div className="day-header">
        <div className="current-date">
          <h2>{isToday ? "Today's Tasks" : "Daily Tasks"}</h2>
          <p>{displayDate}</p>
        </div>
        <div className="date-nav">
          <button className="nav-btn" onClick={handlePrevDay}>&lt;</button>
          <button className="nav-btn" onClick={handleNextDay}>&gt;</button>
        </div>
      </div>

      <form className="add-task-form" onSubmit={addTask}>
        <input 
          type="text" 
          className="task-input" 
          placeholder="What do you need to do today?"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
        />
        <button type="submit" className="add-btn">Add Task</button>
      </form>

      <div className="tasks-list">
        {currentTasks.length === 0 ? (
          <div className="empty-state">
            No tasks scheduled for this day. Enjoy your free time! ✨
          </div>
        ) : (
          currentTasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-content" onClick={() => toggleTask(task.id)}>
                <div className="custom-checkbox"></div>
                <span className="task-text">{task.text}</span>
              </div>
              <button 
                className="delete-btn" 
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(task.id);
                }}
                title="Delete task"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DayTasks;
