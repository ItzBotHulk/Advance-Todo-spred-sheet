import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { fetchTasks, createTask, updateTask } from '../api';
import './Views.css';

const intensityData = [
  { day: 'MON', value: 40 }, { day: 'TUE', value: 60 }, { day: 'WED', value: 50 },
  { day: 'THU', value: 90 }, { day: 'FRI', value: 45 }, { day: 'SAT', value: 30 },
  { day: 'SUN', value: 20 }
];

const weekDays = [
  { id: 1, name: 'MON', date: '01' },
  { id: 2, name: 'TUE', date: '02' },
  { id: 3, name: 'WED', date: '03' },
  { id: 4, name: 'THU', date: '04' },
  { id: 5, name: 'FRI', date: '05' },
  { id: 6, name: 'SAT', date: '06' },
  { id: 7, name: 'SUN', date: '07' }
];

export default function Week() {
  const navigate = useNavigate();
  const [expandedDay, setExpandedDay] = useState(null);
  const [tasks, setTasks] = useState({});

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await fetchTasks();
        const grouped = {};
        data.forEach(t => {
            if (!t.date) return;
            const dayStr = t.date.split('-')[2];
            const dayId = parseInt(dayStr, 10);
            if (!grouped[dayId]) grouped[dayId] = [];
            grouped[dayId].push({ id: t.id, text: t.title, completed: t.status === 'completed' });
        });
        setTasks(grouped);
      } catch(err) { console.error(err); }
    };
    loadTasks();
  }, []);

  const handleDayClick = (id) => {
    setExpandedDay(expandedDay === id ? null : id);
  };

  const handleDateClick = (e, date) => {
    e.stopPropagation();
    navigate('/');
  };

  const addTask = async (dayId, text) => {
    try {
      const payload = { title: text, description: '', status: 'pending', date: `2026-09-${String(dayId).padStart(2, '0')}` };
      const created = await createTask(payload);
      
      const newTasks = tasks[dayId] ? [...tasks[dayId]] : [];
      newTasks.push({ id: created.id, text: created.title, completed: false });
      setTasks({ ...tasks, [dayId]: newTasks });
    } catch(err) { console.error(err); }
  };

  const toggleTask = async (dayId, taskId) => {
    try {
      const taskObj = tasks[dayId].find(t => t.id === taskId);
      if(!taskObj) return;
      
      const newStatus = taskObj.completed ? 'pending' : 'completed';
      await updateTask(taskId, { status: newStatus });
      
      const newTasks = tasks[dayId].map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
      setTasks({ ...tasks, [dayId]: newTasks });
    } catch(err) { console.error(err); }
  };

  return (
    <div className="view-container fade-in">
      <div className="flex-row space-between align-start mb-10">
        <div>
          <div className="text-dim font-space text-xs tracking-wide">WEEKLY ARCHITECTURAL LEDGER / BATCH 04</div>
          <div className="text-h1 mt-2">SEPTEMBER <span style={{color: 'var(--accent-blue)'}}>2026</span></div>
        </div>
        <div className="text-right">
          <div className="text-dim font-space text-xs tracking-wide">INTENSITY INDEX</div>
          <div className="text-h2 mt-1">8.4<span className="text-dim text-sm">/10</span></div>
        </div>
      </div>

      <div className="main-grid">
        <div className="left-col flex-col gap-6">
           <div className="panel" style={{padding: '0', overflow: 'hidden'}}>
               <div className="flex-row space-between align-center border-b border-dark" style={{padding: '24px'}}>
                   <div className="font-space font-medium text-h3">WEEK 36 <span className="text-dim text-xs font-normal">SEPT 01 — SEPT 07</span></div>
                   <span className="badge">CURRENT WEEK</span>
               </div>
               
               <div className="calendar-grid w-full" style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)'}}>
                   {weekDays.map(day => {
                       const isToday = day.id === 2;
                       const textClass = isToday ? 'text-primary font-bold' : 'text-primary';
                       const isExpanded = expandedDay === day.id;

                       return (
                           <div key={day.id} 
                                onClick={() => handleDayClick(day.id)}
                                className={`calendar-cell flex-col align-start p-4 ${isToday ? 'bg-panel-hover' : ''} ${isExpanded ? 'cell-expanded' : ''}`}
                                style={{minHeight: isExpanded ? '240px' : '150px', borderRight: '1px solid rgba(255,255,255,0.05)'}}>
                              <span className="text-dim font-space text-center mb-2" style={{fontSize: '10px'}}>{day.name}</span>
                              <span 
                                 className={`font-space text-sm ${textClass} mb-2 hover-underline cursor-pointer`}
                                 onClick={(e) => handleDateClick(e, day.date)}
                                 style={{zIndex: 10}}
                              >
                                 {day.date}
                              </span>
                              
                              {isExpanded ? (
                                  <div className="w-full mt-2 flex-col fade-in h-100" style={{flex: 1}} onClick={(e) => e.stopPropagation()}>
                                      <div className="flex-col gap-2 flex-1 overflow-y-auto" style={{maxHeight: '130px'}}>
                                          {(tasks[day.id] || []).map(t => (
                                              <div key={t.id} className="flex-row gap-2 align-start">
                                                  <input type="checkbox" checked={t.completed} onChange={() => toggleTask(day.id, t.id)} className="mt-1 custom-checkbox" />
                                                  <span className={t.completed ? 'text-dim' : 'text-primary'} style={{ textDecoration: t.completed ? 'line-through' : 'none', fontSize: '11px', flex: 1, wordBreak: 'break-word' }}>{t.text}</span>
                                              </div>
                                          ))}
                                      </div>
                                      <input 
                                          type="text"
                                          className="task-input mt-2"
                                          style={{minHeight: '30px', padding: '6px 10px', fontSize: '11px'}}
                                          placeholder="+ Add task (Enter)"
                                          onKeyDown={(e) => {
                                              if (e.key === 'Enter' && e.target.value.trim()) {
                                                  addTask(day.id, e.target.value.trim());
                                                  e.target.value = '';
                                              }
                                          }}
                                          autoFocus
                                      />
                                      <div className="flex-row justify-end mt-2">
                                        <button className="btn-small w-max" onClick={(e) => { e.stopPropagation(); setExpandedDay(null); }}>
                                            CLOSE
                                        </button>
                                      </div>
                                  </div>
                              ) : (
                                  <>
                                      {(tasks[day.id] || []).length > 0 && (
                                        <div className="mt-2 text-dim font-space w-full overflow-hidden flex-col gap-1" style={{fontSize: '10px'}}>
                                          {tasks[day.id].slice(0, 4).map(t => (
                                             <div key={t.id} className="flex-row gap-1 align-center whitespace-nowrap overflow-hidden text-ellipsis">
                                                <input type="checkbox" checked={t.completed} readOnly style={{transform: 'scale(0.8)', margin: 0}} />
                                                <span style={{ textDecoration: t.completed ? 'line-through' : 'none', textOverflow: 'ellipsis', overflow: 'hidden' }}>{t.text}</span>
                                             </div>
                                          ))}
                                          {tasks[day.id].length > 4 && <span className="text-xs text-status-active pl-4">+{tasks[day.id].length - 4} more</span>}
                                        </div>
                                      )}
                                      {!(tasks[day.id] || []).length && isToday && (
                                          <div className="mt-auto pt-2 w-full">
                                               <div className="flex-row gap-1 align-center text-status-priority font-space mt-1" style={{fontSize: '8px'}}>
                                                   TARGET ACTIVE
                                               </div>
                                          </div>
                                      )}
                                  </>
                              )}
                           </div>
                       )
                   })}
               </div>
           </div>

           <div className="panel">
              <div className="font-space text-xs tracking-wide mb-6">WEEKLY INITIATIVES</div>
              
              <div className="flex-row space-between py-4 border-b border-dark">
                  <span className="font-space text-sm w-1/4">PROJECT CATALYST</span>
                  <span className="text-sm text-dim flex-1">Finalize architectural schematics for the Tokyo high-rise complex.</span>
                  <div className="flex-col align-end w-1/4">
                      <div className="text-xs font-space mb-1">75%</div>
                      <div className="w-full bg-panel-hover" style={{height:'4px'}}><div className="bg-accent-blue h-full" style={{width:'75%'}}></div></div>
                  </div>
              </div>

              <div className="flex-row space-between py-4 border-b border-dark mt-4">
                  <span className="font-space text-sm w-1/4">DEEP WORK BATCH</span>
                  <span className="text-sm text-dim flex-1">24 Hours of uninterrupted flow state for Ledger 2.0.</span>
                  <div className="flex-col align-end w-1/4">
                      <div className="text-xs font-space mb-1">40%</div>
                      <div className="w-full bg-panel-hover" style={{height:'4px'}}><div className="bg-accent-blue h-full" style={{width:'40%'}}></div></div>
                  </div>
              </div>
           </div>
        </div>

        <div className="right-col flex-col gap-6">
           <div className="panel">
              <div className="font-space text-xs tracking-wide mb-6">WEEKLY INTENSITY MAP</div>
              <div style={{height: '150px', width: '100%'}}>
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={intensityData}>
                       <Bar dataKey="value" fill="var(--text-tertiary)" activeBar={{fill: "var(--accent-blue)"}}/>
                       <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: "var(--text-dim)", fontSize: 10}}/>
                    </BarChart>
                 </ResponsiveContainer>
              </div>
              <div className="flex-row space-between mt-4">
                  <span className="text-dim text-xs">Peak Pulse</span>
                  <span className="font-space">144 BPM</span>
              </div>
              <div className="flex-row space-between mt-2">
                  <span className="text-dim text-xs">Average Depth</span>
                  <span className="font-space">4.2 Hrs</span>
              </div>
           </div>

           <div className="panel">
              <div className="font-space text-xs tracking-wide mb-6">COMPARATIVE PERFORMANCE</div>
              <div className="mb-4">
                  <div className="flex-row space-between font-space text-xs mb-2">
                      <span>DELIVERABLES</span><span className="text-status-active">+12% vs LY</span>
                  </div>
                  <div className="w-full bg-panel-hover" style={{height:'4px'}}><div className="bg-accent-blue h-full" style={{width:'60%'}}></div></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
