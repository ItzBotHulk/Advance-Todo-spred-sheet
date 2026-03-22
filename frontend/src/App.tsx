import React from 'react'
import './App.css'
import MonthMonitor from './components/MonthMonitor'
import Navbar from './components/Navbar'

const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <MonthMonitor />
    </>
  )
}

export default App
