import express from 'express';
import { Project, Task, User } from '../models/index.js';

const router = express.Router();

// GET all projects (includes task completeness metrics)
router.get('/', async (req, res) => {
  try {
    const projects = await Project.findAll({
      include: [{ model: Task }]
    });

    const projectsWithProgress = projects.map(p => {
      const tasks = p.Tasks || [];
      const totalTasks = tasks.length;
      const completedTasks = tasks.filter(t => t.status === 'done').length;
      const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

      return {
        id: p.id,
        name: p.name,
        description: p.description,
        startDate: p.startDate,
        endDate: p.endDate,
        status: p.status,
        totalTasks,
        completedTasks,
        progressPercent,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt
      };
    });

    res.json(projectsWithProgress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single project details with all tasks and task assignees
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: [
        {
          model: Task,
          include: [{ model: User, as: 'assignee', attributes: ['id', 'name', 'email', 'avatarColor'] }]
        }
      ]
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const tasks = project.Tasks || [];
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    res.json({
      ...project.toJSON(),
      totalTasks,
      completedTasks,
      progressPercent
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST a new project
router.post('/', async (req, res) => {
  try {
    const { name, description, startDate, endDate, status } = req.body;
    if (!name || !startDate || !endDate) {
      return res.status(400).json({ error: 'Name, startDate, and endDate are required' });
    }
    const newProject = await Project.create({
      name,
      description,
      startDate,
      endDate,
      status: status || 'planning'
    });
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT (update) a project
router.put('/:id', async (req, res) => {
  try {
    const { name, description, startDate, endDate, status } = req.body;
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await project.update({
      name: name !== undefined ? name : project.name,
      description: description !== undefined ? description : project.description,
      startDate: startDate !== undefined ? startDate : project.startDate,
      endDate: endDate !== undefined ? endDate : project.endDate,
      status: status !== undefined ? status : project.status
    });

    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE a project
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    await project.destroy();
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
