import React from 'react'
import './App.css'
import YearGoals from './components/YearGoals'
import MonthMonitor from './components/MonthMonitor'
import DayTasks from './components/DayTasks'
import Navbar from './components/Navbar'

const App = () => {
  const [currentView, setCurrentView] = React.useState('yearly');

  return (
    <div className="app-container">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="main-content">
        {currentView === 'yearly' && <YearGoals />}
        {currentView === 'monthly' && <MonthMonitor />}
        {currentView === 'daily' && <DayTasks />}
      </main>
    </div>
  )
}

export default App
