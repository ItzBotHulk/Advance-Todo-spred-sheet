import { Search, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import './TopBar.css';

export default function TopBar() {
  return (
    <header className="topbar flex-row space-between">
      <div className="topbar-left flex-row gap-6">
        <div className="focus-brand">FOCUS MODE</div>
        <nav className="topbar-nav flex-row gap-4">
          <button className="nav-link">HOME</button>
          <button className="nav-link">IDEA</button>
          <NavLink to="/timer" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>TIMER</NavLink>
          <button className="nav-link">MANAGER (AI)</button>
        </nav>
      </div>
      
      <div className="topbar-right flex-row gap-4">
        <div className="search-box">
          <Search size={14} className="text-dim" />
          <input type="text" placeholder="COMMAND..." />
        </div>
        <button className="profile-btn">
          <User size={18} />
        </button>
      </div>
    </header>
  );
}
