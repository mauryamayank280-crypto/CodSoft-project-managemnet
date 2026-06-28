import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './components/Dashboard.jsx';
import ProjectDetails from './components/ProjectDetails.jsx';
import TeamManager from './components/TeamManager.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import TaskModal from './components/TaskModal.jsx';

export default function App() {
  // --- States ---
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  
  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard', 'project-detail', 'team'
  const [activeProjectId, setActiveProjectId] = useState(null);
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  
  const [editingProject, setEditingProject] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [activeProjectForTask, setActiveProjectForTask] = useState(null);

  // --- API Fetches ---
  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (!res.ok) throw new Error('Failed to fetch projects');
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error('Error fetching projects:', err);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await fetch('/api/tasks');
      if (!res.ok) throw new Error('Failed to fetch tasks');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users');
      if (!res.ok) throw new Error('Failed to fetch users');
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const fetchAllData = () => {
    fetchProjects();
    fetchTasks();
    fetchUsers();
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // --- Project CRUD handlers ---
  const handleOpenNewProjectModal = () => {
    setEditingProject(null);
    setProjectModalOpen(true);
  };

  const handleOpenEditProjectModal = (project) => {
    setEditingProject(project);
    setProjectModalOpen(true);
  };

  const handleSaveProject = async (payload) => {
    try {
      let res;
      if (payload.id) {
        // Edit project
        res = await fetch(`/api/projects/${payload.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // Create project
        res = await fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to save project');
      }

      setProjectModalOpen(false);
      setEditingProject(null);
      fetchAllData();
    } catch (err) {
      alert(`Project save failed: ${err.message}`);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to permanently delete this project? All associated tasks will be removed.')) {
      return;
    }

    try {
      const res = await fetch(`/api/projects/${projectId}`, {
        method: 'DELETE'
      });

      if (!res.ok) throw new Error('Failed to delete project');

      if (activeProjectId === projectId) {
        setActiveProjectId(null);
        setActiveView('dashboard');
      }

      fetchAllData();
    } catch (err) {
      alert(`Project deletion failed: ${err.message}`);
    }
  };

  // --- Task CRUD handlers ---
  const handleOpenNewTaskModal = (projectId) => {
    setActiveProjectForTask(projectId);
    setEditingTask(null);
    setTaskModalOpen(true);
  };

  const handleOpenEditTaskModal = (task) => {
    setEditingTask(task);
    setActiveProjectForTask(task.projectId);
    setTaskModalOpen(true);
  };

  const handleSaveTask = async (payload) => {
    try {
      let res;
      if (payload.id) {
        // Edit task
        res = await fetch(`/api/tasks/${payload.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // Create task
        res = await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to save task');
      }

      setTaskModalOpen(false);
      setEditingTask(null);
      fetchAllData();
    } catch (err) {
      alert(`Task save failed: ${err.message}`);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE'
      });

      if (!res.ok) throw new Error('Failed to delete task');

      fetchAllData();
    } catch (err) {
      alert(`Task deletion failed: ${err.message}`);
    }
  };

  const handleUpdateTaskStatus = async (taskId, newStatus) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (!res.ok) throw new Error('Failed to update task status');

      fetchAllData();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  // --- Team User handler ---
  const handleAddUser = async (userPayload) => {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userPayload)
    });

    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.error || 'Failed to register team member');
    }

    fetchUsers();
  };

  // Find active project details to pass to details view
  const currentProjectDetails = projects.find(p => p.id === activeProjectId);
  
  // Augment active project's tasks with full details from the master tasks list (includes project title and assignee metadata)
  const currentProjectTasks = currentProjectDetails 
    ? tasks.filter(t => t.projectId === activeProjectId)
    : [];

  const augmentedProject = currentProjectDetails 
    ? { ...currentProjectDetails, Tasks: currentProjectTasks }
    : null;

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar 
        projects={projects}
        activeView={activeView}
        setActiveView={setActiveView}
        activeProjectId={activeProjectId}
        setActiveProjectId={setActiveProjectId}
        onOpenProjectModal={handleOpenOpenNewProjectModal => handleOpenNewProjectModal()}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content Workspace */}
      <main className="main-content">
        {activeView === 'dashboard' && (
          <Dashboard 
            projects={projects}
            tasks={tasks}
            setActiveView={setActiveView}
            setActiveProjectId={setActiveProjectId}
            onOpenProjectModal={handleOpenNewProjectModal}
            onEditProject={handleOpenEditProjectModal}
            onDeleteProject={handleDeleteProject}
          />
        )}

        {activeView === 'project-detail' && (
          <ProjectDetails 
            project={augmentedProject}
            users={users}
            onAddTaskClick={handleOpenNewTaskModal}
            onEditTaskClick={handleOpenEditTaskModal}
            onDeleteTaskClick={handleDeleteTask}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onEditProject={handleOpenEditProjectModal}
            onGoBack={() => {
              setActiveView('dashboard');
              setActiveProjectId(null);
            }}
          />
        )}

        {activeView === 'team' && (
          <TeamManager 
            users={users}
            tasks={tasks}
            onAddUser={handleAddUser}
          />
        )}
      </main>

      {/* Shared Overlays */}
      <ProjectModal 
        project={editingProject}
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        onSave={handleSaveProject}
      />

      <TaskModal 
        task={editingTask}
        users={users}
        projectId={activeProjectForTask}
        isOpen={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSave={handleSaveTask}
      />
    </div>
  );
}
