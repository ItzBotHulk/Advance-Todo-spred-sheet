import { LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Bot, RefreshCw } from 'lucide-react';
import './Views.css';

const hourlyData = [
  { time: '08:00', value: 4 }, { time: '09:00', value: 6 }, { time: '10:00', value: 3 },
  { time: '11:00', value: 8 }, { time: '12:00', value: 12 }, { time: '13:00', value: 7 },
  { time: '14:00', value: 5 }, { time: '15:00', value: 4 }, { time: '16:00', value: 3 },
  { time: '17:00', value: 2 }, { time: '18:00', value: 3 }
];

export default function Day() {
  return (
    <div className="view-container fade-in">
      {/* Header section */}
      <div className="flex-row space-between align-start mb-10">
        <div>
          <div className="text-h1 mb-2">TUESDAY</div>
          <div className="text-h3 font-space">OCTOBER 24, 2026</div>
        </div>
        <div className="text-right">
          <div className="text-dim font-space" style={{fontSize: '10px', letterSpacing:'0.1em'}}>SESSION EFFICIENCY</div>
          <div className="text-h1" style={{fontWeight: 700}}>94%</div>
        </div>
      </div>

      <div className="main-grid">
        <div className="left-col flex-col gap-6">
          {/* Stat Cards */}
          <div className="flex-row gap-4 w-full">
            <div className="panel metric-card flex-1">
              <div className="text-dim text-h4 font-space mb-4 tracking-wide">DEEP WORK</div>
              <div className="flex-row gap-2 align-end">
                <span className="text-h2">05:42</span><span className="text-dim font-space text-sm">HRS</span>
              </div>
            </div>
            <div className="panel metric-card flex-1">
              <div className="text-dim text-h4 font-space mb-4 tracking-wide">PROJECT: ALPHA</div>
              <div className="flex-row gap-2 align-end">
                <span className="text-h2">12</span><span className="text-dim font-space text-sm">TASKS</span>
              </div>
            </div>
            <div className="panel metric-card flex-1">
              <div className="text-dim text-h4 font-space mb-4 tracking-wide">INTERRUPTIONS</div>
              <div className="flex-row gap-2 align-end">
                <span className="text-h2 text-secondary">02</span><span className="text-dim font-space text-sm">LOGS</span>
              </div>
            </div>
          </div>

          {/* Activity Ledger Table */}
          <div className="panel">
            <div className="ledger-header flex-row space-between text-dim font-space text-sm mb-4">
              <span style={{width: '60px'}}>TIME</span>
              <span className="flex-1">ACTIVITY LOG & ARCHITECTURAL NOTES</span>
              <span style={{width: '100px'}}>STATUS</span>
              <span style={{width: '60px', textAlign: 'right'}}>VELOCITY</span>
            </div>
            <hr className="divider" style={{borderColor: 'rgba(255,255,255,0.02)'}}/>
            
            <div className="ledger-row flex-row space-between py-4 border-b border-dark">
                <span className="text-dim font-space" style={{width: '60px'}}>08:00</span>
                <div className="flex-col flex-1">
                    <span className="font-space font-medium text-sm">SYSTEM INITIALIZATION & PLANNING</span>
                    <span className="text-dim text-xs italic">Define core architectural pillars for the quarterly review.</span>
                </div>
                <span style={{width: '100px'}}><span className="badge badge-queued">COMPLETE</span></span>
                <span className="text-right font-space" style={{width: '60px'}}>1.2x</span>
            </div>

            <div className="ledger-row flex-row space-between py-4 border-b border-dark">
                <span className="text-dim font-space" style={{width: '60px'}}>10:30</span>
                <div className="flex-col flex-1">
                    <span className="font-space font-medium text-sm text-primary">CAD DRAFTING: SECTOR 7G MODULES</span>
                    <span className="text-dim text-xs italic">High-density technical drafting. Avoid all external comms.</span>
                </div>
                <span style={{width: '100px'}}><span className="badge badge-active">ACTIVE</span></span>
                <span className="text-right font-space" style={{width: '60px'}}>0.9x</span>
            </div>

            <div className="ledger-row flex-row space-between py-4 border-b border-dark">
                <span className="text-dim font-space" style={{width: '60px'}}>13:15</span>
                <div className="flex-col flex-1">
                    <span className="font-space font-medium text-sm text-secondary">STAKEHOLDER SYNC: INFRASTRUCTURE</span>
                    <span className="text-dim text-xs italic">Coordinate with structural engineers on load-bearing.</span>
                </div>
                <span style={{width: '100px'}}><span className="badge badge-queued">QUEUED</span></span>
                <span className="text-right font-space text-dim" style={{width: '60px'}}>--</span>
            </div>

            <div className="ledger-row flex-row space-between py-4 ledger-priority">
                <span className="text-status-priority font-space" style={{width: '60px'}}>15:00</span>
                <div className="flex-col flex-1">
                    <span className="font-space font-medium text-sm text-status-priority">CRITICAL: BUDGETARY LEDGER RECONCILIATION</span>
                    <span className="text-status-priority text-xs opacity-75">Precision math required. Full focus mode engaged.</span>
                </div>
                <span style={{width: '100px'}}><span className="badge badge-priority">PRIORITY</span></span>
                <span className="text-right font-space text-status-priority" style={{width: '60px'}}>2.4x</span>
            </div>
          </div>
        </div>

        <div className="right-col flex-col gap-6">
           {/* Chart */}
           <div className="panel flex-col h-full" style={{minHeight: '200px'}}>
             <div className="flex-row space-between mb-4">
                 <span className="font-space text-xs tracking-wide">HOURLY VELOCITY</span>
                 <RefreshCw size={12} className="text-dim" />
             </div>
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={hourlyData}>
                 <Bar dataKey="value" fill="var(--text-tertiary)" radius={[2, 2, 0, 0]} 
                      activeBar={{ fill: 'var(--accent-blue)' }}/>
               </BarChart>
             </ResponsiveContainer>
              <div className="flex-row space-between text-dim font-space mt-2" style={{fontSize: '9px'}}>
                 <span>08:00</span><span>12:00</span><span>18:00</span>
             </div>
           </div>

           {/* Upcoming Cycle */}
           <div className="panel h-full">
             <div className="font-space text-xs tracking-wide mb-6">UPCOMING CYCLE</div>
             <div className="cycle-item mb-4 border-l-2 border-text-tertiary pl-4">
                 <div className="text-dim font-space" style={{fontSize: '9px'}}>TOMORROW - OCT 25</div>
                 <div className="font-medium text-sm my-1">Design System Expansion</div>
                 <div className="text-dim text-xs">Review core tokens for the mobile viewport deployment.</div>
             </div>
             <div className="cycle-item mb-4 border-l-2 border-transparent pl-4">
                 <div className="text-dim font-space" style={{fontSize: '9px'}}>THURSDAY - OCT 26</div>
                 <div className="text-secondary text-sm my-1">Client Presentation</div>
             </div>
           </div>

           {/* Manager Advice */}
           <div className="panel ai-advice-panel" style={{borderLeft: '4px solid var(--accent-blue)'}}>
              <div className="flex-row gap-2 mb-4">
                  <div className="bg-panel-hover p-2 rounded-full"><Bot size={16} className="text-accent-blue" /></div>
                  <div className="flex-col">
                      <span className="font-space text-xs tracking-wide">MANAGER ADVICE</span>
                      <span className="text-status-active font-space" style={{fontSize: '9px'}}>● NEURAL_NET: READY</span>
                  </div>
              </div>
              <div className="text-sm text-secondary italic mb-6 leading-relaxed">
                  "Your velocity in 'Deep Work' is peaking. I recommend delaying the Stakeholder Sync by 30 minutes to capitalize on this cognitive flow."
              </div>
              <div className="flex-row gap-2">
                  <button className="btn w-full">ADJUST</button>
                  <button className="btn w-full">DISMISS</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
