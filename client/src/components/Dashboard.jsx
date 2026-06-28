import React from 'react';
import { Briefcase, CheckCircle, Clock, AlertTriangle, Plus, Calendar, Edit3, Trash2, ArrowRight } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard({ 
  projects, 
  tasks, 
  setActiveView, 
  setActiveProjectId, 
  onOpenProjectModal, 
  onEditProject, 
  onDeleteProject 
}) {
  
  // 1. Calculate Metrics
  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;
  const activeProjects = projects.filter(p => p.status === 'active').length;
  
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const activeTasks = totalTasks - completedTasks;

  // Calculate near deadlines (tasks due in <= 3 days, not completed)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const urgentTasksCount = tasks.filter(t => {
    if (t.status === 'done' || !t.dueDate) return false;
    const due = new Date(t.dueDate);
    due.setHours(0, 0, 0, 0);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3; // overdue or due in next 3 days
  }).length;

  // 2. Task status breakdown calculations for inline visual bar chart
  const todoCount = tasks.filter(t => t.status === 'todo').length;
  const inProgressCount = tasks.filter(t => t.status === 'in_progress').length;
  const reviewCount = tasks.filter(t => t.status === 'review').length;
  const doneCount = completedTasks;

  const getPercent = (count) => {
    if (totalTasks === 0) return 0;
    return Math.round((count / totalTasks) * 100);
  };

  const todoPct = getPercent(todoCount);
  const inProgressPct = getPercent(inProgressCount);
  const reviewPct = getPercent(reviewCount);
  const donePct = getPercent(doneCount);

  // Circular progress renderer helper
  const renderProgressCircle = (percent) => {
    const radius = 22;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percent / 100) * circumference;
    return (
      <div className="circular-progress-container">
        <svg width="56" height="56" className="progress-ring">
          <defs>
            <linearGradient id="circle-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <circle 
            stroke="rgba(255, 255, 255, 0.05)" 
            strokeWidth="3.5" 
            fill="transparent" 
            r={radius} 
            cx="28" 
            cy="28" 
          />
          <circle 
            stroke="url(#circle-gradient)" 
            strokeWidth="3.5" 
            fill="transparent" 
            r={radius} 
            cx="28" 
            cy="28" 
            className="progress-ring__circle"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <span className="progress-value">{percent}%</span>
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      {/* Dashboard Welcome Header */}
      <header className="dashboard-header">
        <div className="welcome-message">
          <h1>Project Workspace</h1>
          <p>Welcome back! Here's a breakdown of your current projects and deliverables.</p>
        </div>
        <button className="btn btn-primary" onClick={onOpenProjectModal}>
          <Plus size={18} />
          <span>New Project</span>
        </button>
      </header>

      {/* Metrics Row */}
      <section className="metrics-grid">
        <div className="glass-card metric-card">
          <div className="metric-icon" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
            <Briefcase size={22} />
          </div>
          <div className="metric-info">
            <span className="metric-label">Total Projects</span>
            <h3 className="metric-value">{totalProjects}</h3>
            <span className="metric-subtext">{activeProjects} active, {completedProjects} completed</span>
          </div>
        </div>

        <div className="glass-card metric-card">
          <div className="metric-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
            <Clock size={22} />
          </div>
          <div className="metric-info">
            <span className="metric-label">Active Tasks</span>
            <h3 className="metric-value">{activeTasks}</h3>
            <span className="metric-subtext">Assigned action items in progress</span>
          </div>
        </div>

        <div className="glass-card metric-card">
          <div className="metric-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
            <CheckCircle size={22} />
          </div>
          <div className="metric-info">
            <span className="metric-label">Tasks Completed</span>
            <h3 className="metric-value">{completedTasks}</h3>
            <span className="metric-subtext">{totalTasks > 0 ? Math.round((completedTasks/totalTasks)*100) : 0}% completion rate</span>
          </div>
        </div>

        <div className="glass-card metric-card urgent">
          <div className="metric-icon" style={{ backgroundColor: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e' }}>
            <AlertTriangle size={22} />
          </div>
          <div className="metric-info">
            <span className="metric-label">Near Deadline</span>
            <h3 className="metric-value">{urgentTasksCount}</h3>
            <span className="metric-subtext">Due in 3 days or overdue</span>
          </div>
        </div>
      </section>

      {/* Visual Analytics Segment */}
      {totalTasks > 0 && (
        <section className="glass-card analytics-card">
          <h3>Task Status Allocation</h3>
          <div className="status-progress-bar">
            {todoCount > 0 && <div className="status-segment segment-todo" style={{ width: `${todoPct}%` }} title={`To Do: ${todoCount} (${todoPct}%)`} />}
            {inProgressCount > 0 && <div className="status-segment segment-inprogress" style={{ width: `${inProgressPct}%` }} title={`In Progress: ${inProgressCount} (${inProgressPct}%)`} />}
            {reviewCount > 0 && <div className="status-segment segment-review" style={{ width: `${reviewPct}%` }} title={`Review: ${reviewCount} (${reviewPct}%)`} />}
            {doneCount > 0 && <div className="status-segment segment-done" style={{ width: `${donePct}%` }} title={`Completed: ${doneCount} (${donePct}%)`} />}
          </div>
          <div className="status-legend-grid">
            <div className="legend-item">
              <span className="legend-color-dot color-todo" />
              <span className="legend-label">To Do ({todoCount})</span>
              <span className="legend-val">{todoPct}%</span>
            </div>
            <div className="legend-item">
              <span className="legend-color-dot color-inprogress" />
              <span className="legend-label">In Progress ({inProgressCount})</span>
              <span className="legend-val">{inProgressPct}%</span>
            </div>
            <div className="legend-item">
              <span className="legend-color-dot color-review" />
              <span className="legend-label">Under Review ({reviewCount})</span>
              <span className="legend-val">{reviewPct}%</span>
            </div>
            <div className="legend-item">
              <span className="legend-color-dot color-done" />
              <span className="legend-label">Done ({doneCount})</span>
              <span className="legend-val">{donePct}%</span>
            </div>
          </div>
        </section>
      )}

      {/* Projects Grid Section */}
      <section className="dashboard-projects-section">
        <div className="section-title-row">
          <h2>Active Workspaces</h2>
          <span className="project-count-indicator">{totalProjects} Projects</span>
        </div>

        {projects.length === 0 ? (
          <div className="glass-card empty-dashboard-state">
            <Briefcase size={40} className="empty-state-icon" />
            <h3>No projects created yet</h3>
            <p>Get started by setting up your first project, listing deliverables and team assignments.</p>
            <button className="btn btn-primary" onClick={onOpenProjectModal}>
              <Plus size={16} />
              <span>Create Project</span>
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="glass-card project-card"
              >
                {/* Card Top Details */}
                <div className="project-card-header">
                  <span className={`badge badge-${project.status}`}>
                    {project.status === 'in_progress' ? 'In Progress' : project.status}
                  </span>
                  
                  {/* Actions Dropdown / Row */}
                  <div className="project-card-actions" onClick={(e) => e.stopPropagation()}>
                    <button 
                      className="btn-icon card-action-btn" 
                      onClick={() => onEditProject(project)} 
                      title="Edit Project"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button 
                      className="btn-icon card-action-btn delete-btn" 
                      onClick={() => onDeleteProject(project.id)} 
                      title="Delete Project"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Card Main Info */}
                <div 
                  className="project-card-body"
                  onClick={() => {
                    setActiveProjectId(project.id);
                    setActiveView('project-detail');
                  }}
                >
                  <h3 className="project-card-title">{project.name}</h3>
                  <p className="project-card-desc">{project.description || 'No description provided.'}</p>
                  
                  {/* Date ranges */}
                  <div className="project-card-dates">
                    <Calendar size={14} className="date-icon" />
                    <span>{project.startDate} to {project.endDate}</span>
                  </div>

                  {/* Progress segment */}
                  <div className="project-card-progress-section">
                    <div className="progress-info-row">
                      <span className="progress-label">Completeness</span>
                      <span className="progress-tasks-count">{project.completedTasks}/{project.totalTasks} Tasks</span>
                    </div>
                    
                    <div className="project-card-footer">
                      {renderProgressCircle(project.progressPercent || 0)}
                      <div className="enter-workspace-link">
                        <span>Open Details</span>
                        <ArrowRight size={14} className="arrow-icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
