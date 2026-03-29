import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { createTimerSession } from '../api';
import './Views.css';

export default function Timer() {
  const [activeTab, setActiveTab] = useState('timer');
  const [timeLeft, setTimeLeft] = useState(0); 
  const [isRunning, setIsRunning] = useState(false);
  const [initialTime, setInitialTime] = useState(0);

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      // Log session to backend
      const duration = Math.floor(initialTime / 60);
      if (duration > 0) {
          createTimerSession({
              session_type: activeTab,
              duration_minutes: duration,
              date: new Date().toISOString().split('T')[0]
          }).catch(err => console.error("Failed to save session:", err));
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, activeTab, initialTime]);

  const toggleTimer = () => {
    if (timeLeft > 0) setIsRunning(!isRunning);
  };
  
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(initialTime);
  };

  const setPreset = (mins) => {
    const secs = mins * 60;
    setInitialTime(secs);
    setTimeLeft(secs);
    setIsRunning(false);
  };

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = initialTime > 0 ? ((initialTime - timeLeft) / initialTime) * 100 : 0;

  // Initialize with a default value so it doesn't just say 00:00 blindly
  useEffect(() => {
     setPreset(activeTab === 'timer' ? 5 : 25);
  }, [activeTab]);

  return (
     <div className="view-container fade-in flex-col align-center justify-center p-6" style={{ minHeight: '80vh', display: 'flex' }}>
         {/* Title area for layout integration */}
         <div className="mb-10 text-center w-full">
            <div className="text-dim font-space text-xs tracking-wide">PRODUCTIVITY MODULE</div>
            <div className="text-h1 mt-2">DASHBOARD</div>
         </div>

         <div className="panel flex-col align-center justify-center" style={{ width: '100%', maxWidth: '600px', padding: '56px 48px', position: 'relative', overflow: 'hidden', margin: '0 auto', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
             
             {/* Progress glow for focus mode */}
             {activeTab === 'focus' && (
                 <div className="focus-progress-bg fade-in" style={{ 
                     position: 'absolute', top: 0, left: 0, height: '100%', width: `${progress}%`,
                     background: 'rgba(43, 108, 176, 0.1)', transition: 'width 1s linear', zIndex: 1
                 }} />
             )}

             {/* Tab Toggle - Segmented Control */}
             <div className="flex-row mb-12 p-1" style={{ position: 'relative', zIndex: 10, background: 'var(--bg-panel-hover)', borderRadius: '12px', border: '1px solid var(--border-color)', width: '100%', maxWidth: '400px' }}>
                 <button 
                     className="font-space font-medium" 
                     onClick={() => setActiveTab('timer')}
                     style={{
                         background: activeTab === 'timer' ? 'rgba(255,255,255,0.05)' : 'transparent',
                         color: activeTab === 'timer' ? 'var(--text-primary)' : 'var(--text-dim)',
                         padding: '12px 32px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.3s ease', border: 'none', letterSpacing: '0.05em', flex: 1,
                         boxShadow: activeTab === 'timer' ? '0 4px 12px rgba(0,0,0,0.2)' : 'none'
                     }}>
                     TIMER
                 </button>
                 <button 
                     className="font-space font-medium" 
                     onClick={() => setActiveTab('focus')}
                     style={{
                         background: activeTab === 'focus' ? '#4C1D95' : 'transparent', 
                         color: activeTab === 'focus' ? '#fff' : 'var(--text-dim)',
                         padding: '12px 32px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.3s ease', border: 'none', letterSpacing: '0.05em', flex: 1,
                         boxShadow: activeTab === 'focus' ? '0 4px 12px rgba(0,0,0,0.4)' : 'none'
                     }}>
                     FOCUS MODE
                 </button>
             </div>

             {/* Display Circle */}
             <div className="flex-row align-center justify-center mb-12" style={{ position: 'relative', zIndex: 10 }}>
                <div style={{ position: 'relative', width: '320px', height: '320px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <svg width="320" height="320" style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
                      <circle
                         cx="160" cy="160" r="150"
                         stroke="var(--border-color)"
                         strokeWidth="4" fill="none"
                      />
                      <circle
                         cx="160" cy="160" r="150"
                         stroke={activeTab === 'focus' ? '#8B5CF6' : 'var(--accent-blue)'}
                         strokeWidth="8" fill="none"
                         strokeLinecap="round"
                         strokeDasharray={2 * Math.PI * 150}
                         strokeDashoffset={(progress / 100) * (2 * Math.PI * 150)}
                         style={{ transition: 'stroke-dashoffset 1s linear' }}
                      />
                   </svg>
                   <div className="timer-display font-space text-center" style={{ 
                       fontSize: '72px', fontWeight: 'bold', 
                       color: activeTab === 'focus' ? '#DDD6FE' : 'var(--text-primary)', 
                       position: 'relative', zIndex: 10, lineHeight: 1, 
                       textShadow: activeTab === 'focus' ? '0 0 40px rgba(139, 92, 246, 0.4)' : 'none',
                       fontVariantNumeric: 'tabular-nums'
                   }}>
                       {formatTime(timeLeft)}
                   </div>
                </div>
             </div>

             {/* Presets */}
             <div className="flex-row gap-4 mb-12 align-center justify-center flex-wrap" style={{ position: 'relative', zIndex: 10 }}>
                 {activeTab === 'timer' ? (
                     <>
                        <button className="btn-small font-space" style={{borderRadius: '8px', background: 'var(--bg-panel)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '8px 16px'}} onClick={() => setPreset(5)}>5 MIN</button>
                        <button className="btn-small font-space" style={{borderRadius: '8px', background: 'var(--bg-panel)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '8px 16px'}} onClick={() => setPreset(10)}>10 MIN</button>
                        <button className="btn-small font-space" style={{borderRadius: '8px', background: 'var(--bg-panel)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '8px 16px'}} onClick={() => setPreset(15)}>15 MIN</button>
                     </>
                 ) : (
                     <>
                        <button className="btn-small font-space" style={{borderRadius: '8px', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', color: '#C4B5FD', padding: '8px 16px'}} onClick={() => setPreset(25)}>POMODORO (25M)</button>
                        <button className="btn-small font-space" style={{borderRadius: '8px', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', color: '#C4B5FD', padding: '8px 16px'}} onClick={() => setPreset(50)}>DEEP WORK (50M)</button>
                        <button className="btn-small font-space" style={{borderRadius: '8px', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', color: '#C4B5FD', padding: '8px 16px'}} onClick={() => setPreset(90)}>FLOW STATE (90M)</button>
                     </>
                 )}
             </div>

             {/* Controls */}
             <div className="flex-row gap-6 align-center justify-center" style={{ position: 'relative', zIndex: 10 }}>
                 <button className="flex-row align-center justify-center" onClick={resetTimer} style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--bg-panel-hover)', border: '1px solid var(--border-color)', color: 'var(--text-dim)', cursor: 'pointer', transition: 'all 0.2s ease', display: 'flex' }}>
                     <RotateCcw size={22} />
                 </button>
                 <button className="flex-row align-center justify-center shadow-lg" onClick={toggleTimer} style={{ 
                     width: '88px', height: '88px', borderRadius: '50%', display: 'flex',
                     background: activeTab === 'focus' ? '#7C3AED' : 'var(--accent-blue)', 
                     border: 'none', color: '#fff', cursor: 'pointer', transition: 'all 0.2s ease' 
                 }}>
                     {isRunning ? <Pause size={36} /> : <Play size={36} style={{marginLeft: '4px'}} />}
                 </button>
             </div>
             
             {/* Subtext */}
             {activeTab === 'focus' && (
                 <div className="text-dim font-space text-xs mt-10 text-center fade-in" style={{position: 'relative', zIndex: 10, letterSpacing: '0.1em'}}>
                    DISTRACTIONS MINIMIZED. STAY COMMITTED.
                 </div>
             )}

         </div>
     </div>
  );
}
