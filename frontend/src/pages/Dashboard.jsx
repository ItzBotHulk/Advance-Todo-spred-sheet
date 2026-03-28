import React from 'react';
import Header from '../components/Header';
import ChoreCard from '../components/ChoreCard';
import './Dashboard.css';

export default function Dashboard({ user, group, chores, onToggleComplete }) {
  // Get tasks due today or overdue assigned to user
  const myPendingChores = chores.filter(c => c.assignedTo === user.id && c.status !== 'completed');

  return (
    <div className="animate-fade-in">
      <Header groupName={group.name} userAvatar={user.avatar} points={user.points} />
      
      <div className="dashboard-content">
        <section className="welcome-section mb-4">
          <h2>Welcome back, {user.name.split(' ')[0]}!</h2>
          <p className="text-muted">You have {myPendingChores.length} chores pending.</p>
        </section>

        <section className="dashboard-widgets flex-row gap-3 mb-4">
          <div className="glass-card stat-card w-full text-center">
            <h3>{myPendingChores.length}</h3>
            <p className="text-muted" style={{fontSize: '12px'}}>Tasks Due</p>
          </div>
          <div className="glass-card stat-card w-full text-center">
            <h3 className="text-gradient">Rank #2</h3>
            <p className="text-muted" style={{fontSize: '12px'}}>In Group</p>
          </div>
        </section>

        <section className="recent-chores">
          <div className="flex-row justify-between mb-2">
            <h3>My Pending Chores</h3>
            <span className="text-gradient" style={{fontSize: '12px', cursor: 'pointer'}}>View All</span>
          </div>
          
          {myPendingChores.length === 0 ? (
            <div className="glass-card text-center text-muted py-4">
              <p>You're all caught up! 🎉</p>
            </div>
          ) : (
            myPendingChores.slice(0, 3).map(chore => (
              <ChoreCard 
                key={chore.id} 
                chore={chore} 
                member={user} 
                onToggleComplete={onToggleComplete} 
              />
            ))
          )}
        </section>
      </div>
    </div>
  );
}
