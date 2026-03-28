import { NavLink } from 'react-router-dom';
import { Calendar, CalendarDays, Grid, LayoutDashboard, FileText, Bot, Settings, HelpCircle } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <aside className="sidebar flex-col space-between">
      <div>
        <div className="sidebar-logo">
          <div className="text-dim text-h4">SYSTEM</div>
          <div className="text-h2 font-space">ARCHITECT</div>
          <div className="text-dim" style={{ fontSize: '10px', marginTop: '4px', letterSpacing: '0.1em' }}>PRODUCTIVITY LEDGER</div>
        </div>

        <nav className="sidebar-nav flex-col gap-2 mt-8">
          <NavLink to="/year" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Grid size={18} /> YEAR
          </NavLink>
          <NavLink to="/month" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <CalendarDays size={18} /> MONTH
          </NavLink>
          <NavLink to="/week" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} /> WEEK
          </NavLink>
          <NavLink to="/" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
             <Calendar size={18} /> DAY
          </NavLink>

          <hr className="divider" />
          
          <button className="sidebar-link">
             <FileText size={18} /> NOTEPAD
          </button>
          <button className="sidebar-link">
             <Bot size={18} /> AI ASSISTANT
          </button>
        </nav>
      </div>

      <div className="sidebar-footer flex-col gap-4">
        <button className="btn-primary w-full" style={{ padding: '16px 0' }}>FOCUS START</button>
        
        <div className="flex-col gap-2">
            <button className="sidebar-link muted">
                <Settings size={14} /> SETTINGS
            </button>
            <button className="sidebar-link muted">
                <HelpCircle size={14} /> SUPPORT
            </button>
        </div>
      </div>
    </aside>
  );
}
