import React, { useState } from 'react';
import { User, Mail, Clipboard, Plus, ShieldAlert } from 'lucide-react';
import './TeamManager.css';

export default function TeamManager({ users, tasks, onAddUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatarColor, setAvatarColor] = useState('#6366f1');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const colorOptions = [
    '#6366f1', // Indigo
    '#8b5cf6', // Violet
    '#ec4899', // Pink
    '#f43f5e', // Rose
    '#f59e0b', // Amber
    '#10b981', // Emerald
    '#06b6d4', // Cyan
    '#3b82f6', // Blue
  ];

  const getMemberStats = (userId) => {
    const memberTasks = tasks.filter(t => t.assignedTo === userId);
    const total = memberTasks.length;
    const completed = memberTasks.filter(t => t.status === 'done').length;
    const active = total - completed;
    return { total, completed, active };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name || !email) {
      setErrorMsg('Please fill in all fields.');
      return;
    }

    try {
      await onAddUser({ name, email, avatarColor });
      setSuccessMsg('Team member registered successfully!');
      setName('');
      setEmail('');
      setAvatarColor(colorOptions[Math.floor(Math.random() * colorOptions.length)]);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to add team member.');
    }
  };

  return (
    <div className="team-manager-container">
      <header className="team-header">
        <h1>Team Collaboration</h1>
        <p>Manage workspaces, assign tasks, and view individual workloads.</p>
      </header>

      <div className="team-layout">
        
        {/* Members Workloads Grid */}
        <div className="members-workloads-panel">
          <h2>Team Members ({users.length})</h2>
          
          <div className="members-grid">
            {users.map((member) => {
              const stats = getMemberStats(member.id);
              const initials = member.name.split(' ').map(n => n[0]).join('');

              return (
                <div key={member.id} className="glass-card member-card">
                  <div className="member-card-header">
                    <div className="avatar member-avatar" style={{ backgroundColor: member.avatarColor }}>
                      {initials}
                    </div>
                    <div className="member-info">
                      <h3>{member.name}</h3>
                      <span className="member-email">
                        <Mail size={12} />
                        <span>{member.email}</span>
                      </span>
                    </div>
                  </div>

                  <div className="member-stats-row">
                    <div className="stat-box">
                      <span className="stat-num">{stats.total}</span>
                      <span className="stat-label">Total Tasks</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-num active">{stats.active}</span>
                      <span className="stat-label">Active</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-num completed">{stats.completed}</span>
                      <span className="stat-label">Completed</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Register Member Form */}
        <div className="glass-card register-member-card">
          <h2>Register Team Member</h2>
          <p>Add a new developer or manager to allocate tasks inside project workspaces.</p>

          <form onSubmit={handleSubmit} className="register-form">
            {errorMsg && (
              <div className="form-alert error">
                <ShieldAlert size={16} />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="form-alert success">
                <span>{successMsg}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name-input">Full Name</label>
              <input 
                id="name-input"
                type="text" 
                className="form-control" 
                placeholder="e.g. Alice Johnson"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email-input">Email Address</label>
              <input 
                id="email-input"
                type="email" 
                className="form-control" 
                placeholder="e.g. alice@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Avatar Visual Tag</label>
              <div className="color-selector-grid">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`color-dot-btn ${avatarColor === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setAvatarColor(color)}
                    aria-label={`Select avatar color ${color}`}
                  />
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              <Plus size={16} />
              <span>Register Member</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
