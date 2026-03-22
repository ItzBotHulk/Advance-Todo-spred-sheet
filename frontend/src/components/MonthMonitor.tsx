import React, { useState } from 'react';
import './MonthMonitor.css';

interface Habit {
  id: number;
  name: string;
  completedDays: boolean[];
}

const MonthMonitor: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth(); // 0-11
  
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonth);
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  
  // Calculate days in the selected month
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Initialize with some empty habits (e.g. 24 rows matching the image)
  const initialHabits: Habit[] = Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    name: '',
    completedDays: Array(31).fill(false) // max 31 days
  }));

  const [habits, setHabits] = useState<Habit[]>(initialHabits);

  const toggleDay = (habitId: number, dayIndex: number) => {
    setHabits(habits.map((habit) => {
      if (habit.id === habitId) {
        const newCompletedDays = [...habit.completedDays];
        newCompletedDays[dayIndex] = !newCompletedDays[dayIndex];
        return { ...habit, completedDays: newCompletedDays };
      }
      return habit;
    }));
  };

  const updateHabitName = (habitId: number, newName: string) => {
    setHabits(habits.map((habit) => 
      habit.id === habitId ? { ...habit, name: newName } : habit
    ));
  };

  const months: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="spreadsheet-container">
      <div className="table-responsive">
        <table className="tracker-table">
          <thead>
            {/* Top Header Row with Month/Year spans */}
            <tr className="header-top-row">
              <th rowSpan={2} className="col-id">#</th>
              <th rowSpan={2} className="col-habit">Habit</th>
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
              <th rowSpan={2} className="col-days-comp">Days<br/>comp</th>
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
                  <td className="cell-id">{habit.id}</td>
                  <td className="cell-habit">
                    <input 
                      type="text" 
                      value={habit.name}
                      onChange={(e) => updateHabitName(habit.id, e.target.value)}
                      className="habit-input"
                    />
                  </td>
                  {daysArray.map((day, dayIndex) => (
                    <td key={day} className="cell-checkbox" onClick={() => toggleDay(habit.id, dayIndex)}>
                      <input 
                        type="checkbox" 
                        checked={habit.completedDays[dayIndex]} 
                        readOnly // The onChange logic is handled by the td click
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
