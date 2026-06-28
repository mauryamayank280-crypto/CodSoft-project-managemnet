import React, { useState, useEffect } from 'react';
import { X, Folder, Calendar } from 'lucide-react';
import './ProjectModal.css';

export default function ProjectModal({ project, isOpen, onClose, onSave }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState('planning');
  const [errorMsg, setErrorMsg] = useState('');

  // Sync state if editing a project
  useEffect(() => {
    if (project) {
      setName(project.name || '');
      setDescription(project.description || '');
      setStartDate(project.startDate || '');
      setEndDate(project.endDate || '');
      setStatus(project.status || 'planning');
    } else {
      // Default to empty for new project
      setName('');
      setDescription('');
      const today = new Date().toISOString().split('T')[0];
      setStartDate(today);
      
      const twoWeeksLater = new Date();
      twoWeeksLater.setDate(twoWeeksLater.getDate() + 14);
      setEndDate(twoWeeksLater.toISOString().split('T')[0]);
      setStatus('planning');
    }
    setErrorMsg('');
  }, [project, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name || !startDate || !endDate) {
      setErrorMsg('Project Name, Start Date, and Target End Date are required.');
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      setErrorMsg('Target End Date cannot be earlier than the Start Date.');
      return;
    }

    const payload = {
      name,
      description,
      startDate,
      endDate,
      status
    };

    if (project) {
      payload.id = project.id;
    }

    onSave(payload);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-backdrop" onClick={onClose} />
      
      <div className="glass-card modal-container">
        
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            <div className="modal-title-icon">
              <Folder size={18} />
            </div>
            <h2>{project ? 'Edit Project Workspace' : 'Create Project Workspace'}</h2>
          </div>
          <button className="btn-icon modal-close-btn" onClick={onClose} title="Close Modal">
            <X size={18} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="modal-form">
          {errorMsg && (
            <div className="modal-alert-error">
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="proj-name">Project Title</label>
            <input 
              id="proj-name"
              type="text" 
              className="form-control" 
              placeholder="e.g. Website Redesign v2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="proj-desc">Workspace Description</label>
            <textarea 
              id="proj-desc"
              className="form-control" 
              placeholder="Outline the main targets, technologies, and collaborative workflows..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-dates-row">
            <div className="form-group">
              <label htmlFor="proj-start">Start Date</label>
              <input 
                id="proj-start"
                type="date" 
                className="form-control" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="proj-end">Target End Date</label>
              <input 
                id="proj-end"
                type="date" 
                className="form-control" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="proj-status">Status</label>
            <select 
              id="proj-status"
              className="form-control" 
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="planning">Planning</option>
              <option value="active">Active</option>
              <option value="paused">On Hold</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Form Actions */}
          <div className="modal-footer-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {project ? 'Save Changes' : 'Create Workspace'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
