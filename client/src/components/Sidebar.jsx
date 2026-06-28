import React from 'react';
import { LayoutDashboard, Users, FolderPlus, Folder, Menu, X, CheckSquare } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ 
  projects, 
  activeView, 
  setActiveView, 
  activeProjectId, 
  setActiveProjectId, 
  onOpenProjectModal,
  sidebarOpen,
  setSidebarOpen 
}) {
  return (
    <>
      {/* Mobile Sidebar Toggle Button */}
      <button 
        className="sidebar-mobile-toggle btn-icon" 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle navigation menu"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Backdrop overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`sidebar-container ${sidebarOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-brand">
          <div className="brand-logo">
            <CheckSquare size={24} color="#6366f1" />
          </div>
          <h2>Aura<span>PM</span></h2>
        </div>

        {/* Navigation Items */}
        <nav className="sidebar-menu">
          <div className="menu-group">
            <span className="menu-group-title">Overview</span>
            
            <button 
              className={`menu-item ${activeView === 'dashboard' ? 'active' : ''}`}
              onClick={() => {
                setActiveView('dashboard');
                setActiveProjectId(null);
                setSidebarOpen(false);
              }}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
            
            <button 
              className={`menu-item ${activeView === 'team' ? 'active' : ''}`}
              onClick={() => {
                setActiveView('team');
                setActiveProjectId(null);
                setSidebarOpen(false);
              }}
            >
              <Users size={18} />
              <span>Team Manager</span>
            </button>
          </div>

          {/* Projects Submenu */}
          <div className="menu-group project-group">
            <div className="menu-group-header">
              <span className="menu-group-title">Projects</span>
              <button 
                className="btn-add-project" 
                onClick={onOpenProjectModal} 
                title="Create New Project"
              >
                <FolderPlus size={16} />
              </button>
            </div>

            <div className="sidebar-projects-list">
              {projects.length === 0 ? (
                <div className="empty-projects-msg">No projects available</div>
              ) : (
                projects.map((proj) => (
                  <button
                    key={proj.id}
                    className={`menu-item project-item ${activeProjectId === proj.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveProjectId(proj.id);
                      setActiveView('project-detail');
                      setSidebarOpen(false);
                    }}
                  >
                    <Folder size={16} className="project-icon" />
                    <div className="project-info-text">
                      <span className="project-name">{proj.name}</span>
                      <div className="project-progress-bar-container">
                        <div 
                          className="project-progress-bar-fill" 
                          style={{ width: `${proj.progressPercent || 0}%` }}
                        />
                      </div>
                    </div>
                    <span className="project-percentage">{proj.progressPercent || 0}%</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="user-profile-badge">
            <div className="avatar" style={{ backgroundColor: '#6366f1' }}>PM</div>
            <div className="user-profile-info">
              <span className="profile-name">Manager Workspace</span>
              <span className="profile-role">Project Admin</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
