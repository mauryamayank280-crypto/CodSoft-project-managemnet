import React from 'react';
import { Calendar, AlertCircle, ArrowLeftRight, Check, Edit2, Trash2, ChevronLeft, ChevronRight, UserPlus } from 'lucide-react';
import './ProjectBoard.css';

export default function ProjectBoard({ 
  tasks, 
  onEditTask, 
  onDeleteTask, 
  onUpdateTaskStatus 
}) {
  const columns = [
    { id: 'todo', title: 'To Do', color: '#6b7280' },
    { id: 'in_progress', title: 'In Progress', color: '#f59e0b' },
    { id: 'review', title: 'Under Review', color: '#06b6d4' },
    { id: 'done', title: 'Completed', color: '#10b981' }
  ];

  // Helper to determine if date is overdue/near (within 2 days)
  const isDateUrgent = (dueDate, status) => {
    if (status === 'done' || !dueDate) return false;
    const today = new Date();
    today.setHours(0,0,0,0);
    const due = new Date(dueDate);
    due.setHours(0,0,0,0);
    return due <= today; // true if overdue or today
  };

  const shiftStatus = (task, direction) => {
    const statusOrder = ['todo', 'in_progress', 'review', 'done'];
    const currentIndex = statusOrder.indexOf(task.status);
    let newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < statusOrder.length) {
      onUpdateTaskStatus(task.id, statusOrder[newIndex]);
    }
  };

  const getPriorityBadge = (priority) => {
    return <span className={`badge badge-${priority}`}>{priority}</span>;
  };

  return (
    <div className="kanban-board-container">
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.id);

        return (
          <div key={col.id} className="kanban-column">
            {/* Column Title */}
            <div className="kanban-column-header">
              <div className="column-title-dot" style={{ backgroundColor: col.color }} />
              <h3>{col.title}</h3>
              <span className="column-count-bubble">{colTasks.length}</span>
            </div>

            {/* Tasks list */}
            <div className="kanban-cards-list">
              {colTasks.length === 0 ? (
                <div className="empty-column-card">
                  <span>No tasks here</span>
                </div>
              ) : (
                colTasks.map((task) => {
                  const urgent = isDateUrgent(task.dueDate, task.status);
                  return (
                    <div key={task.id} className={`glass-card kanban-card ${urgent ? 'urgent-border' : ''}`}>
                      
                      {/* Card Top */}
                      <div className="kanban-card-top">
                        {getPriorityBadge(task.priority)}
                        
                        <div className="kanban-card-actions">
                          <button 
                            className="card-action-mini-btn" 
                            onClick={() => onEditTask(task)} 
                            title="Edit Task"
                          >
                            <Edit2 size={12} />
                          </button>
                          <button 
                            className="card-action-mini-btn delete" 
                            onClick={() => onDeleteTask(task.id)} 
                            title="Delete Task"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>

                      {/* Card Info */}
                      <div className="kanban-card-info">
                        <h4>{task.title}</h4>
                        {task.description && <p>{task.description}</p>}
                      </div>

                      {/* Card Bottom Meta */}
                      <div className="kanban-card-meta">
                        {/* Due Date Indicator */}
                        {task.dueDate ? (
                          <div className={`meta-due-date ${urgent ? 'date-urgent' : ''}`}>
                            <Calendar size={12} />
                            <span>{task.dueDate}</span>
                          </div>
                        ) : (
                          <div className="meta-due-date none">
                            <span>No date</span>
                          </div>
                        )}

                        {/* Assignee Avatar */}
                        {task.assignee ? (
                          <div 
                            className="avatar avatar-sm assignee-avatar" 
                            style={{ backgroundColor: task.assignee.avatarColor }}
                            title={`Assigned to: ${task.assignee.name}`}
                          >
                            {task.assignee.name.split(' ').map(n=>n[0]).join('')}
                          </div>
                        ) : (
                          <div className="unassigned-avatar" title="Unassigned">
                            <UserPlus size={12} />
                          </div>
                        )}
                      </div>

                      {/* Column quick shifting buttons */}
                      <div className="kanban-card-footer-controls">
                        <button 
                          className="control-btn"
                          disabled={task.status === 'todo'}
                          onClick={() => shiftStatus(task, -1)}
                          title="Move Left"
                        >
                          <ChevronLeft size={14} />
                        </button>
                        
                        <span className="control-label">Shift Status</span>

                        <button 
                          className="control-btn"
                          disabled={task.status === 'done'}
                          onClick={() => shiftStatus(task, 1)}
                          title="Move Right"
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>

                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
