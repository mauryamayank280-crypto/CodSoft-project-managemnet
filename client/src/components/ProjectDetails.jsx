import React, { useState } from 'react';
import { Kanban, List, CalendarDays, Settings, Plus, Edit3, Trash2, Calendar, CheckSquare, ArrowLeft } from 'lucide-react';
import ProjectBoard from './ProjectBoard.jsx';
import TimelineView from './TimelineView.jsx';
import './ProjectDetails.css';

export default function ProjectDetails({ 
  project, 
  users, 
  onAddTaskClick, 
  onEditTaskClick, 
  onDeleteTaskClick, 
  onUpdateTaskStatus,
  onEditProject,
  onGoBack 
}) {
  const [activeTab, setActiveTab] = useState('board');

  if (!project) {
    return <div className="project-detail-loading">Loading Workspace...</div>;
  }

  const tasks = project.Tasks || [];

  // Helper for priority badges
  const getPriorityBadge = (priority) => {
    return <span className={`badge badge-${priority}`}>{priority}</span>;
  };

  // Helper for status badges
  const getStatusBadge = (status) => {
    let text = status;
    if (status === 'in_progress') text = 'In Progress';
    return <span className={`badge badge-${status}`}>{text}</span>;
  };

  return (
    <div className="project-detail-container">
      {/* Detail Header */}
      <header className="project-detail-header">
        <div className="header-left">
          <button className="btn-icon btn-back" onClick={onGoBack} title="Back to Dashboard">
            <ArrowLeft size={16} />
          </button>
          
          <div className="project-title-area">
            <div className="project-title-row-top">
              <h1>{project.name}</h1>
              <span className={`badge badge-${project.status}`}>
                {project.status === 'in_progress' ? 'In Progress' : project.status}
              </span>
            </div>
            
            <div className="project-meta-row">
              <span className="meta-dates">
                <Calendar size={13} />
                <span>{project.startDate} to {project.endDate}</span>
              </span>
              <span className="meta-tasks-count">
                <CheckSquare size={13} />
                <span>{tasks.filter(t => t.status === 'done').length}/{tasks.length} Tasks ({project.progressPercent || 0}%)</span>
              </span>
            </div>
          </div>
        </div>

        <div className="header-right">
          <button className="btn btn-secondary" onClick={() => onEditProject(project)}>
            <Edit3 size={16} />
            <span>Edit Project</span>
          </button>
          <button className="btn btn-primary" onClick={() => onAddTaskClick(project.id)}>
            <Plus size={16} />
            <span>Add Task</span>
          </button>
        </div>
      </header>

      {/* Tabs Selector */}
      <div className="project-tabs-container">
        <button 
          className={`tab-btn ${activeTab === 'board' ? 'active' : ''}`}
          onClick={() => setActiveTab('board')}
        >
          <Kanban size={16} />
          <span>Kanban Board</span>
          <span className="tab-count-badge">{tasks.length}</span>
        </button>

        <button 
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          <List size={16} />
          <span>List View</span>
        </button>

        <button 
          className={`tab-btn ${activeTab === 'timeline' ? 'active' : ''}`}
          onClick={() => setActiveTab('timeline')}
        >
          <CalendarDays size={16} />
          <span>Timeline</span>
        </button>
      </div>

      {/* Main Tab Area */}
      <div className="project-tab-content">
        {activeTab === 'board' && (
          <ProjectBoard 
            tasks={tasks} 
            onEditTask={onEditTaskClick} 
            onDeleteTask={onDeleteTaskClick} 
            onUpdateTaskStatus={onUpdateTaskStatus} 
          />
        )}

        {activeTab === 'list' && (
          <div className="glass-card task-list-view">
            {tasks.length === 0 ? (
              <div className="empty-tasks-list">
                <p>No tasks created in this project.</p>
                <button className="btn btn-primary btn-sm" onClick={() => onAddTaskClick(project.id)}>
                  <Plus size={14} />
                  <span>Create Task</span>
                </button>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="task-table">
                  <thead>
                    <tr>
                      <th>Task Title</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Due Date</th>
                      <th>Assignee</th>
                      <th className="actions-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((task) => (
                      <tr key={task.id}>
                        <td>
                          <div className="task-table-title">{task.title}</div>
                          {task.description && <div className="task-table-desc">{task.description}</div>}
                        </td>
                        <td>{getStatusBadge(task.status)}</td>
                        <td>{getPriorityBadge(task.priority)}</td>
                        <td>
                          <span className="task-table-date">
                            {task.dueDate ? task.dueDate : 'No due date'}
                          </span>
                        </td>
                        <td>
                          {task.assignee ? (
                            <div className="task-table-assignee" title={task.assignee.email}>
                              <div className="avatar avatar-sm" style={{ backgroundColor: task.assignee.avatarColor }}>
                                {task.assignee.name.split(' ').map(n=>n[0]).join('')}
                              </div>
                              <span>{task.assignee.name}</span>
                            </div>
                          ) : (
                            <span className="unassigned-text">Unassigned</span>
                          )}
                        </td>
                        <td>
                          <div className="task-table-actions">
                            <button 
                              className="btn-icon btn-sm" 
                              onClick={() => onEditTaskClick(task)}
                              title="Edit Task"
                            >
                              <Edit3 size={12} />
                            </button>
                            <button 
                              className="btn-icon btn-sm delete-btn" 
                              onClick={() => onDeleteTaskClick(task.id)}
                              title="Delete Task"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'timeline' && (
          <TimelineView tasks={tasks} />
        )}
      </div>
    </div>
  );
}
