import React, { useState, useEffect } from 'react';
import { X, CheckSquare, Calendar, User } from 'lucide-react';
import './TaskModal.css';

export default function TaskModal({ task, users, projectId, isOpen, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('todo');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Sync state if editing a task
  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setStatus(task.status || 'todo');
      setPriority(task.priority || 'medium');
      setDueDate(task.dueDate || '');
      setAssignedTo(task.assignedTo || '');
    } else {
      // Reset for new task
      setTitle('');
      setDescription('');
      setStatus('todo');
      setPriority('medium');
      // Default due date to 5 days from today
      const fiveDaysLater = new Date();
      fiveDaysLater.setDate(fiveDaysLater.getDate() + 5);
      setDueDate(fiveDaysLater.toISOString().split('T')[0]);
      setAssignedTo('');
    }
    setErrorMsg('');
  }, [task, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title) {
      setErrorMsg('Task Title is required.');
      return;
    }

    const payload = {
      title,
      description,
      status,
      priority,
      dueDate: dueDate || null,
      assignedTo: assignedTo ? parseInt(assignedTo) : null,
      projectId
    };

    if (task) {
      payload.id = task.id;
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
              <CheckSquare size={18} />
            </div>
            <h2>{task ? 'Edit Action Item' : 'Add New Task'}</h2>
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
            <label htmlFor="task-title">Task Title</label>
            <input 
              id="task-title"
              type="text" 
              className="form-control" 
              placeholder="e.g. Code REST APIs endpoints"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-desc">Task Description</label>
            <textarea 
              id="task-desc"
              className="form-control" 
              placeholder="Provide context, constraints, and success criteria for this task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-grid-three">
            <div className="form-group">
              <label htmlFor="task-status">Status</label>
              <select 
                id="task-status"
                className="form-control" 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Completed</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="task-priority">Priority</label>
              <select 
                id="task-priority"
                className="form-control" 
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="task-due">Due Date</label>
              <input 
                id="task-due"
                type="date" 
                className="form-control" 
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="task-assignee">Assigned Colleague</label>
            <select 
              id="task-assignee"
              className="form-control" 
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            >
              <option value="">Unassigned</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
          </div>

          {/* Form Actions */}
          <div className="modal-footer-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {task ? 'Save Deliverable' : 'Create Task'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
