import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, CartesianGrid } from 'recharts';
import './Views.css';

const growthData = [
  { name: 'Q1', "2025": 40, "2026": 60 },
  { name: 'Q2', "2025": 45, "2026": 65 },
  { name: 'Q3', "2025": 30, "2026": 80 },
  { name: 'Q4', "2025": 55, "2026": 70 },
];

const monthsList = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const generateMonthGrid = (year, monthIndex) => {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  return days;
};

export default function Year() {
  const currentYear = 2026;
  const currentMonthIdx = 2; // March
  const currentDate = 28;

  const renderMiniCalendar = (monthName, index) => {
    const days = generateMonthGrid(currentYear, index);
    const isCurrentMonth = index === currentMonthIdx;

    return (
      <div key={monthName} style={{ position: 'relative' }}>
        <div className="flex-col" style={{
           transform: isCurrentMonth ? 'scale(1.06)' : 'none',
           zIndex: isCurrentMonth ? 10 : 1,
           position: 'relative',
           backgroundColor: isCurrentMonth ? 'var(--bg-panel-hover)' : 'transparent',
           borderRadius: '16px',
           padding: '24px 16px',
           boxShadow: isCurrentMonth ? '0 10px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.05)' : 'none',
           transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
           height: '100%'
        }}>
          <div className="font-space text-sm mb-6 font-medium" style={{color: isCurrentMonth ? 'var(--accent-blue)' : 'var(--text-primary)'}}>{monthName}</div>
          <div className="w-full" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px 4px' }}>
          {weekDays.map((d, i) => (
            <div key={`header-${i}`} className="text-dim font-space text-center mb-2" style={{ fontSize: '10px' }}>{d}</div>
          ))}
          {days.map((d, i) => {
            if (!d) return <div key={`empty-${i}`} className="text-center" style={{ height: '24px' }}></div>;
            
            const isToday = isCurrentMonth && d === currentDate;
            return (
               <div key={`day-${d}`} className={`mini-date ${isToday ? 'is-today' : 'text-primary'}`} 
                    style={{ opacity: isToday ? 1 : 0.8 }}>
                 {d}
               </div>
            )
          })}
        </div>
      </div>
     </div>
    );
  };
  return (
    <div className="view-container fade-in">
      <div className="mb-8">
        <div className="text-dim font-space text-xs tracking-wide">STRATEGIC OVERVIEW</div>
        <div className="text-h1 mt-2">{currentYear} FISCAL YEAR</div>
      </div>

      <div className="panel mb-10" style={{ padding: '48px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px 32px' }}>
             {monthsList.map((m, i) => renderMiniCalendar(m, i))}
        </div>
      </div>

      <div className="main-grid">
        <div className="left-col flex-col gap-6">
          <div className="panel">
            <div className="flex-row space-between align-start mb-10">
               <div>
                  <div className="font-space font-medium tracking-wide">PRODUCTIVITY GROWTH</div>
                  <div className="text-dim" style={{fontSize: '9px', letterSpacing: '0.1em'}}>YEAR-OVER-YEAR DELTA ANALYSIS</div>
               </div>
               <div className="text-right">
                  <div className="text-h2 text-status-priority" style={{color: '#F56565'}}>+24.8%</div>
                  <div className="flex-row gap-2 mt-2 font-space text-xs justify-end">
                      <span style={{color: '#2C5282'}}>■ 2025</span>
                      <span style={{color: '#63B3ED'}}>■ 2026 (EST)</span>
                  </div>
               </div>
            </div>

            <div style={{height: '240px', width: '100%'}}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={growthData} barGap={4}>
                  <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="var(--text-tertiary)" fontSize={10} fontFamily="Space Grotesk"/>
                  <Tooltip cursor={{fill: 'rgba(255,255,255,0.02)'}} contentStyle={{background: 'var(--bg-panel)', border: 'none', color: '#fff'}}/>
                  <Bar dataKey="2025" fill="#2C5282" />
                  <Bar dataKey="2026" fill="#63B3ED" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="right-col flex-col gap-6">
           <div className="panel">
               <div className="font-space text-xs tracking-wide mb-6">LEDGER METRICS</div>
               
               <div className="flex-row space-between py-4 border-b border-dark">
                   <span className="text-sm">Total Deep Work</span>
                   <span className="font-space font-medium">1,420H</span>
               </div>
               <div className="flex-row space-between py-4 border-b border-dark">
                   <span className="text-sm">Project Velocity</span>
                   <span className="font-space font-medium">88.2%</span>
               </div>
               <div className="flex-row space-between py-4 border-b border-dark">
                   <span className="text-sm">Efficiency Rating</span>
                   <span className="font-space font-medium">A+</span>
               </div>
               <div className="flex-row space-between py-4 border-l-2 border-status-priority pl-4 mt-2" style={{borderColor: '#F56565'}}>
                   <span className="text-sm text-status-priority">Burnout Risk</span>
                   <span className="font-space font-medium text-status-priority">LOW</span>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
}
