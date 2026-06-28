import React from 'react';
import { Calendar, Info } from 'lucide-react';
import './TimelineView.css';

export default function TimelineView({ tasks }) {
  
  // Create an array of 14 days starting from today for our timeline window
  const getTimelineDays = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const current = new Date();
      current.setDate(today.getDate() + i);
      days.push({
        dateString: current.toISOString().split('T')[0],
        dayOfMonth: current.getDate(),
        dayOfWeek: current.toLocaleDateString('en-US', { weekday: 'narrow' }),
        isToday: i === 0
      });
    }
    return days;
  };

  const timelineDays = getTimelineDays();
  const tasksWithDates = tasks.filter(t => t.dueDate);

  const getStatusColor = (status) => {
    switch (status) {
      case 'todo': return 'var(--status-todo)';
      case 'in_progress': return 'var(--status-inprogress)';
      case 'review': return 'var(--status-review)';
      case 'done': return 'var(--status-done)';
      default: return '#6366f1';
    }
  };

  return (
    <div className="glass-card timeline-view-card">
      <div className="timeline-view-header">
        <div className="timeline-info-badge">
          <Info size={14} />
          <span>Deadlines schedule for the next 14 days</span>
        </div>
        
        <div className="timeline-legend">
          <div className="legend-item"><span className="dot todo" /> Todo</div>
          <div className="legend-item"><span className="dot inprogress" /> In Progress</div>
          <div className="legend-item"><span className="dot review" /> Review</div>
          <div className="legend-item"><span className="dot done" /> Completed</div>
        </div>
      </div>

      {tasksWithDates.length === 0 ? (
        <div className="empty-timeline-state">
          <Calendar size={36} />
          <p>No tasks with due dates in this project. Assign due dates to tasks to view them on the timeline.</p>
        </div>
      ) : (
        <div className="timeline-grid-wrapper">
          <div className="timeline-table">
            
            {/* Timeline Column Headers */}
            <div className="timeline-row header-row">
              <div className="timeline-cell task-title-cell header">Task Name</div>
              <div className="timeline-cells-grid">
                {timelineDays.map((day, idx) => (
                  <div 
                    key={idx} 
                    className={`timeline-day-column-header ${day.isToday ? 'today' : ''}`}
                  >
                    <span className="day-name">{day.dayOfWeek}</span>
                    <span className="day-num">{day.dayOfMonth}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline Task Rows */}
            <div className="timeline-rows-container">
              {tasksWithDates.map((task) => {
                // Find matching index in our timeline window
                const dueIndex = timelineDays.findIndex(d => d.dateString === task.dueDate);
                
                return (
                  <div key={task.id} className="timeline-row task-row">
                    <div className="timeline-cell task-title-cell">
                      <span className="task-title" title={task.title}>{task.title}</span>
                      <span className="task-priority-indicator" style={{ backgroundColor: getStatusColor(task.status) }} />
                    </div>

                    <div className="timeline-cells-grid">
                      {timelineDays.map((day, idx) => {
                        const isDueDate = idx === dueIndex;
                        const isPriorToDue = dueIndex !== -1 && idx >= dueIndex - 2 && idx <= dueIndex;
                        
                        return (
                          <div 
                            key={idx} 
                            className={`timeline-cell-day ${day.isToday ? 'today-col' : ''}`}
                          >
                            {/* Render a Gantt bar representing the lead-up to the due date (3 days window) */}
                            {dueIndex !== -1 && isPriorToDue && (
                              <div 
                                className={`gantt-bar-segment ${idx === dueIndex - 2 ? 'bar-start' : ''} ${idx === dueIndex ? 'bar-end' : ''}`}
                                style={{ backgroundColor: getStatusColor(task.status) }}
                                title={`Due Date: ${task.dueDate}`}
                              >
                                {isDueDate && (
                                  <span className="gantt-bar-title">Target</span>
                                )}
                              </div>
                            )}

                            {/* Render a single marker for dates outside the current 14 days grid view */}
                            {dueIndex === -1 && task.dueDate === day.dateString && (
                              <div 
                                className="gantt-marker"
                                style={{ backgroundColor: getStatusColor(task.status) }}
                                title={`Due Date: ${task.dueDate}`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
