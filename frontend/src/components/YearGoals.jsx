import React, { useState } from 'react';
import './YearGoals.css';

const YearGoals = () => {
  const currentYear = new Date().getFullYear();
  const [goals, setGoals] = useState([
    { id: 1, text: 'Read 24 books', completed: false },
    { id: 2, text: 'Launch a new side project', completed: false }
  ]);
  const [newGoalText, setNewGoalText] = useState('');

  const addGoal = (e) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;

    setGoals([...goals, {
      id: Date.now(),
      text: newGoalText,
      completed: false
    }]);
    setNewGoalText('');
  };

  const toggleGoal = (id) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    ));
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  return (
    <div className="year-goals-container">
      <div className="year-header">
        <h1 className="year-title">{currentYear} Goals</h1>
        <p className="year-subtitle">Set your big picture aims and aspirations for the year.</p>
      </div>

      <form className="add-goal-form" onSubmit={addGoal}>
        <input 
          type="text" 
          className="goal-input" 
          placeholder="What's a huge milestone you want to achieve this year?"
          value={newGoalText}
          onChange={(e) => setNewGoalText(e.target.value)}
        />
        <button type="submit" className="add-goal-btn">Set Goal</button>
      </form>

      <div className="goals-grid">
        {goals.length === 0 ? (
          <div className="empty-state">
            Your canvas for {currentYear} is blank. Dream big and set your first goal! ✨
          </div>
        ) : (
          goals.map(goal => (
            <div key={goal.id} className={`goal-card ${goal.completed ? 'completed' : ''}`}>
              <div className="goal-header">
                <div className="goal-text">{goal.text}</div>
                <div className="goal-actions">
                  <button 
                    className="icon-btn complete" 
                    onClick={() => toggleGoal(goal.id)}
                    title={goal.completed ? "Mark as incomplete" : "Mark as complete"}
                  >
                    ✓
                  </button>
                  <button 
                    className="icon-btn delete" 
                    onClick={() => deleteGoal(goal.id)}
                    title="Delete goal"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default YearGoals;
