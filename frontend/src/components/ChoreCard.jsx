import { Calendar, User as UserIcon, CheckCircle2, Circle } from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';
import './ChoreCard.css';

export default function ChoreCard({ chore, member, onToggleComplete }) {
  const isCompleted = chore.status === 'completed';
  const dueDate = new Date(chore.dueDate);
  const overdue = isPast(dueDate) && !isToday(dueDate) && !isCompleted;
  
  return (
    <div className={`glass-card chore-card ${isCompleted ? 'completed' : ''} animate-slide-up`}>
      <div className="chore-header flex-row justify-between mb-2">
        <div className="chore-title flex-col">
          <h3 className={isCompleted ? 'strike-through' : ''}>{chore.title}</h3>
          <span className={`points-pill ${isCompleted ? 'bg-success' : 'bg-accent'}`}>
            +{chore.points} pts
          </span>
        </div>
        <button 
          className={`toggle-btn ${isCompleted ? 'success' : 'default'}`}
          onClick={() => onToggleComplete(chore.id)}
        >
          {isCompleted ? <CheckCircle2 size={26} color="var(--success)" /> : <Circle size={26} color="var(--text-secondary)" />}
        </button>
      </div>
      
      <p className="chore-desc text-muted mb-4">{chore.description}</p>
      
      <div className="chore-footer flex-row justify-between text-muted text-sm">
        <div className={`flex-row gap-2 ${overdue ? 'text-danger' : ''}`}>
          <Calendar size={14} />
          <span>
            {overdue ? 'Overdue - ' : ''}
            {isToday(dueDate) ? 'Today' : format(dueDate, 'MMM d')}
          </span>
        </div>
        
        <div className="flex-row gap-2">
          {member ? (
             <>
               <img src={member.avatar} alt={member.name} className="avatar-xs" />
               <span>{member.name.split(' ')[0]}</span>
             </>
          ) : (
            <>
              <UserIcon size={14} />
              <span>Unassigned</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
