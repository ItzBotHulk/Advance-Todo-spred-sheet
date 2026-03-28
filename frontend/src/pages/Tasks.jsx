import React, { useState } from 'react';
import Header from '../components/Header';
import ChoreCard from '../components/ChoreCard';
import { Plus } from 'lucide-react';
import './Tasks.css';

export default function Tasks({ user, group, chores, onToggleComplete }) {
  const [filter, setFilter] = useState('all'); // all, mine, unassigned, completed

  const filteredChores = chores.filter(c => {
    if (filter === 'mine') return c.assignedTo === user.id && c.status !== 'completed';
    if (filter === 'unassigned') return c.assignedTo === null && c.status !== 'completed';
    if (filter === 'completed') return c.status === 'completed';
    return c.status !== 'completed'; // 'all' default pending
  });

  const getMember = (id) => group.members.find(m => m.id === id);

  return (
    <div className="animate-fade-in tasks-page">
      <Header groupName={group.name} userAvatar={user.avatar} points={user.points} />
      
      <div className="tasks-content">
        <h2 className="mb-4">Task List</h2>
        
        <div className="filter-tabs flex-row mb-4">
          <button className={`tab-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Pending</button>
          <button className={`tab-btn ${filter === 'mine' ? 'active' : ''}`} onClick={() => setFilter('mine')}>Mine</button>
          <button className={`tab-btn ${filter === 'unassigned' ? 'active' : ''}`} onClick={() => setFilter('unassigned')}>Unassigned</button>
          <button className={`tab-btn ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>Done</button>
        </div>

        <div className="chores-list">
           {filteredChores.length === 0 ? (
            <div className="glass-card text-center text-muted" style={{padding: '40px 20px'}}>
              <p>No chores found for this view. 🎉</p>
            </div>
           ) : (
             filteredChores.map(chore => (
               <ChoreCard 
                 key={chore.id} 
                 chore={chore} 
                 member={getMember(chore.assignedTo)} 
                 onToggleComplete={onToggleComplete} 
               />
             ))
           )}
        </div>
      </div>

      <button className="fab btn-primary">
        <Plus size={24} />
      </button>
    </div>
  );
}
