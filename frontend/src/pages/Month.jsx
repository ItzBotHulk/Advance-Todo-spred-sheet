import { useState } from 'react';
import { Calendar, Target, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Views.css';

const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const dates = Array.from({length: 31}, (_, i) => i + 1);

export default function Month() {
  const navigate = useNavigate();
  const [expandedDate, setExpandedDate] = useState(null);
  const [tasks, setTasks] = useState({
     1: [{ id: 1, text: "KICKOFF MTG", completed: false }],
     3: [{ id: 2, text: "Finish Tokyo design module", completed: true }],
     10: [{ id: 3, text: "Strategy Audit", completed: false }]
  });

  const handleDayClick = (date) => {
    setExpandedDate(expandedDate === date ? null : date);
  };

  const handleDateClick = (e, date) => {
    e.stopPropagation();
    navigate('/');
  };

  const addTask = (date, text) => {
    const newTasks = tasks[date] ? [...tasks[date]] : [];
    newTasks.push({ id: Date.now(), text, completed: false });
    setTasks({ ...tasks, [date]: newTasks });
  };

  const toggleTask = (date, taskId) => {
    const newTasks = tasks[date].map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
    setTasks({ ...tasks, [date]: newTasks });
  };


  return (
    <div className="view-container fade-in">
      <div className="mb-10">
        <div className="text-dim font-space text-xs tracking-wide">FISCAL YEAR 2024 / Q1-Q3 OVERVIEW</div>
        <div className="text-h1 mt-2">MONTHLY CALENDAR</div>
      </div>

      <div className="main-grid">
        <div className="left-col flex-col gap-6" style={{ gridColumn: 'span 2' }}>
          
          <div className="panel" style={{padding: '0'}}>
             <div className="flex-row space-between p-6" style={{padding: '24px'}}>
                 <div className="text-h1" style={{fontSize: '56px'}}>JANUARY</div>
                 <div className="text-right">
                    <div className="text-dim font-space text-xs tracking-wide">PRIORITY STATUS</div>
                    <div className="text-h4 text-status-priority mt-1">CRITICAL PATH</div>
                 </div>
             </div>

             {/* Grid implementation */}
             <div className="calendar-grid w-full" style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderTop: '1px solid rgba(255,255,255,0.05)'}}>
                 {days.map(d => (
                     <div key={d} 
                          onClick={() => navigate('/week')}
                          className="text-dim font-space text-center py-2 border-b border-dark cursor-pointer transition-colors hover-underline hover-text-primary" 
                          style={{fontSize: '10px'}}>{d}</div>
                 ))}
                 
                 {dates.map(date => {
                     // Add some dummy states based on date
                     const isToday = date === 22;
                     const textClass = isToday ? 'text-primary font-bold' : (date > 31 ? 'text-tertiary' : 'text-primary');
                     const isExpanded = expandedDate === date;

                     return (
                             <div key={date} 
                                  onClick={() => handleDayClick(date)}
                                  className={`calendar-cell flex-col align-start p-4 ${isToday ? 'bg-panel-hover' : ''} ${isExpanded ? 'cell-expanded' : ''}`}
                                  style={{minHeight: isExpanded ? '240px' : '120px', borderRight: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                                <span 
                                   className={`font-space text-sm ${textClass} hover-underline cursor-pointer`}
                                   onClick={(e) => handleDateClick(e, date)}
                                   style={{zIndex: 10}}
                                >
                                   {date.toString().padStart(2, '0')}
                                </span>
                                
                                {isExpanded ? (
                                    <div className="w-full mt-2 flex-col fade-in h-full h-100" style={{flex: 1}} onClick={(e) => e.stopPropagation()}>
                                        <div className="flex-col gap-2 flex-1 overflow-y-auto" style={{maxHeight: '130px'}}>
                                            {(tasks[date] || []).map(t => (
                                                <div key={t.id} className="flex-row gap-2 align-start">
                                                    <input type="checkbox" checked={t.completed} onChange={() => toggleTask(date, t.id)} className="mt-1 custom-checkbox" />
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
                                                    addTask(date, e.target.value.trim());
                                                    e.target.value = '';
                                                }
                                            }}
                                            autoFocus
                                        />
                                        <div className="flex-row justify-end mt-2">
                                          <button className="btn-small w-max" onClick={(e) => { e.stopPropagation(); setExpandedDate(null); }}>
                                              CLOSE
                                          </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        {(tasks[date] || []).length > 0 && (
                                          <div className="mt-2 text-dim font-space w-full overflow-hidden flex-col gap-1" style={{fontSize: '10px'}}>
                                            {tasks[date].slice(0, 3).map(t => (
                                               <div key={t.id} className="flex-row gap-1 align-center whitespace-nowrap overflow-hidden text-ellipsis">
                                                  <input type="checkbox" checked={t.completed} readOnly style={{transform: 'scale(0.8)', margin: 0}} />
                                                  <span style={{ textDecoration: t.completed ? 'line-through' : 'none', textOverflow: 'ellipsis', overflow: 'hidden' }}>{t.text}</span>
                                               </div>
                                            ))}
                                            {tasks[date].length > 3 && <span className="text-xs text-status-active pl-4">+{tasks[date].length - 3} more</span>}
                                          </div>
                                        )}
                                        
                                        {isToday && (
                                            <div className="mt-auto pt-2 w-full">
                                                 <div className="text-primary font-space" style={{fontSize: '9px'}}>PRESENT DAY</div>
                                                 <div className="flex-row gap-1 align-center text-status-priority font-space mt-1" style={{fontSize: '8px'}}>
                                                     <Target size={8} /> {(tasks[date] || []).length} TASKS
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
        </div>

        <div className="right-col flex-col gap-6">
           <div className="panel" style={{borderTop: '2px solid var(--accent-blue)'}}>
              <div className="font-space text-xs tracking-wide mb-6 flex-row space-between">
                  GOALS AIM
                  <Target size={16} className="text-dim"/>
              </div>
              
              <div className="mb-4">
                  <div className="text-dim font-space text-xs mb-1">PRIMARY OBJECTIVE</div>
                  <div className="text-sm">Finalize high-fidelity prototype for Stakeholder Review phase 2.</div>
              </div>
              <div className="mb-4">
                  <div className="text-dim font-space text-xs mb-1">SUCCESS METRIC</div>
                  <div className="text-sm"> &gt; 95% test coverage on core functional modules.</div>
              </div>
              <div className="mb-6">
                  <div className="text-dim font-space text-xs mb-1">RISK MITIGATION</div>
                  <div className="text-sm">Backlog refactoring scheduled for weekends if sprint lags.</div>
              </div>
              <button className="btn-primary w-full">UPDATE STRATEGIC AIM</button>
           </div>
        </div>
      </div>
    </div>
  );
}
