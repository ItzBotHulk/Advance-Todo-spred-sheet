import React from 'react';
import './Navbar.css';

const Navbar = ({ currentView, setCurrentView }) => {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="nav-logo-icon"></span>
        HabitFlow
      </div>
      
      <ul className="nav-links">
        <li 
          className={`nav-item ${currentView === 'yearly' ? 'active' : ''}`}
          onClick={() => setCurrentView('yearly')}
        >
          Yearly Goals
        </li>
        <li 
          className={`nav-item ${currentView === 'monthly' ? 'active' : ''}`}
          onClick={() => setCurrentView('monthly')}
        >
          Monthly Tracker
        </li>
        <li 
          className={`nav-item ${currentView === 'daily' ? 'active' : ''}`}
          onClick={() => setCurrentView('daily')}
        >
          Daily Tasks
        </li>
      </ul>
      
      <div className="nav-actions">
        {currentView === 'yearly' && <button className="btn-primary" onClick={() => setCurrentView('monthly')}>Plan Month</button>}
        {currentView === 'monthly' && <button className="btn-primary" onClick={() => setCurrentView('daily')}>Plan Day</button>}
        {currentView === 'daily' && <button className="btn-primary" style={{background: 'var(--success)'}}>Focus Mode</button>}
      </div>
    </nav>
  );
};

export default Navbar;