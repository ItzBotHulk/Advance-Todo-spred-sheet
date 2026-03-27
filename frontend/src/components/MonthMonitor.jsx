import React, { useState } from 'react';
import './MonthMonitor.css';



const MonthMonitor = () => {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth(); // 0-11
  
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  
  // Calculate days in the selected month
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Initialize with some empty habits (e.g. 15 rows)
  const initialHabits = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    name: '',
    completedDays: Array(31).fill(false) // max 31 days
  }));

  const [habits, setHabits] = useState(initialHabits);

  const toggleDay = (habitId, dayIndex) => {
    setHabits(habits.map((habit) => {
      if (habit.id === habitId) {
        const newCompletedDays = [...habit.completedDays];
        newCompletedDays[dayIndex] = !newCompletedDays[dayIndex];
        return { ...habit, completedDays: newCompletedDays };
      }
      return habit;
    }));
  };

  const updateHabitName = (habitId, newName) => {
    setHabits(habits.map((habit) => 
      habit.id === habitId ? { ...habit, name: newName } : habit
    ));
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="spreadsheet-container">
      <div className="monitor-header">
        <div className="monitor-title">
          <h2>Habit Tracker</h2>
          <p>Track your daily goals effortlessly.</p>
        </div>
      </div>
      
      <div className="table-responsive">
        <table className="tracker-table">
          <thead>
            {/* Top Header Row with Month/Year spans */}
            <tr className="header-top-row">
              <th rowSpan={2} className="col-id">#</th>
              <th rowSpan={2} className="col-habit">Habit Focus</th>
              <th colSpan={15} className="col-month-select">
                <div className="select-container">
                  <span>Month:</span>
                  <select 
                    value={selectedMonth} 
                    onChange={(e) => setSelectedMonth(Number(e.target.value))}
                    className="transparent-select"
                  >
                    {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
                  </select>
                </div>
              </th>
              <th colSpan={daysInMonth - 15} className="col-year-select">
                 <div className="select-container">
                  <span>Year:</span>
                  <select 
                     value={selectedYear}
                     onChange={(e) => setSelectedYear(Number(e.target.value))}
                     className="transparent-select"
                  >
                    {[2024, 2025, 2026, 2027].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </th>
              <th rowSpan={2} className="col-days-comp">Total<br/>Days</th>
            </tr>
            {/* Day Numbers Row */}
            <tr className="header-days-row">
              {daysArray.map(day => (
                <th key={day} className="col-day">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => {
              const daysCompletedCount = habit.completedDays.slice(0, daysInMonth).filter(Boolean).length;
              return (
                <tr key={habit.id}>
                  <td className="cell-id">
                    {habit.id < 10 ? `0${habit.id}` : habit.id}
                  </td>
                  <td className="cell-habit">
                    <input 
                      type="text" 
                      value={habit.name}
                      onChange={(e) => updateHabitName(habit.id, e.target.value)}
                      className="habit-input"
                      placeholder="Enter a new habit..."
                    />
                  </td>
                  {daysArray.map((day, dayIndex) => (
                    <td 
                      key={day} 
                      className={`cell-checkbox ${habit.completedDays[dayIndex] ? 'active' : ''}`} 
                      onClick={() => toggleDay(habit.id, dayIndex)}
                    >
                      <input 
                        type="checkbox" 
                        checked={habit.completedDays[dayIndex]} 
                        readOnly // The onClick logic is handled by the td click
                        className="day-checkbox"
                      />
                    </td>
                  ))}
                  <td className="cell-total">{daysCompletedCount}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MonthMonitor;
