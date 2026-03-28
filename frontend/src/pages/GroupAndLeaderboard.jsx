import React from 'react';
import Header from '../components/Header';
import { UserPlus, Star } from 'lucide-react';
import './Pages.css';

export function Group({ user, group }) {
  return (
    <div className="animate-fade-in page-container">
      <Header groupName={group.name} userAvatar={user.avatar} points={user.points} />
      <div className="page-content">
        <div className="flex-row justify-between mb-4">
            <h2>Group Members</h2>
            <button className="icon-btn text-accent">
                <UserPlus size={20} />
            </button>
        </div>
        
        <div className="glass-card flex-col gap-3">
            {group.members.map(member => (
                <div key={member.id} className="member-row flex-row justify-between">
                    <div className="flex-row gap-3">
                        <img src={member.avatar} alt="avatar" className="avatar-md" />
                        <div className="flex-col">
                            <h4>{member.name} {member.id === user.id ? '(You)' : ''}</h4>
                            <span className="text-muted" style={{fontSize: '12px'}}>{member.role}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <button className="btn-secondary w-full mt-4">Invite New Member</button>
      </div>
    </div>
  );
}

export function Leaderboard({ user, group }) {
   // Sort members by points descending
   const sortedMembers = [...group.members].sort((a, b) => b.points - a.points);

   return (
    <div className="animate-fade-in page-container">
      <Header groupName={group.name} userAvatar={user.avatar} points={user.points} />
      <div className="page-content">
        <h2 className="mb-4">Leaderboard</h2>
        <p className="text-muted mb-4" style={{fontSize: '14px'}}>See who's carrying the team this week! Cash in points for custom rewards.</p>

        <div className="leaderboard-podium flex-col gap-3">
            {sortedMembers.map((member, index) => (
                <div key={member.id} className={`glass-card rank-card flex-row justify-between ${index === 0 ? 'top-rank' : ''}`}>
                    <div className="flex-row gap-3 align-center">
                        <div className={`rank-number ${index === 0 ? 'text-gradient font-bold' : 'text-muted'}`}>
                           {index + 1}
                        </div>
                        <img src={member.avatar} alt="avatar" className="avatar-md" />
                        <h4>{member.name}</h4>
                    </div>
                    <div className="points-pill flex-row gap-1 align-center bg-accent">
                        <Star size={12} fill="white" />
                        {member.points}
                    </div>
                </div>
            ))}
        </div>
        <button className="btn-primary w-full mt-4">View Rewards</button>
      </div>
    </div>
  );
}
