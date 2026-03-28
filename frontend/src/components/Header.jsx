import { Bell, User } from 'lucide-react';
import './Header.css';

export default function Header({ groupName, userAvatar, points }) {
  return (
    <header className="header animate-fade-in">
      <div className="header-left">
        <h1 className="text-gradient">ChoreFlow</h1>
        <p className="text-muted" style={{ fontSize: '12px' }}>{groupName}</p>
      </div>
      <div className="header-right flex-row gap-3">
        <div className="points-badge">
          <span className="points-val">{points}</span>
          <span className="points-label">pts</span>
        </div>
        <button className="icon-btn">
          <Bell size={20} />
        </button>
        <img src={userAvatar} alt="User" className="avatar-sm" />
      </div>
    </header>
  );
}
