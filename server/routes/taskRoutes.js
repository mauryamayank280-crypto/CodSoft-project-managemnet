import express from 'express';
import { Task, User, Project } from '../models/index.js';

const router = express.Router();

// GET all tasks (useful for global metrics)
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.findAll({
      include: [
        { model: Project, attributes: ['id', 'name'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email', 'avatarColor'] }
      ],
      order: [['dueDate', 'ASC']]
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST a new task
router.post('/', async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, projectId, assignedTo } = req.body;
    if (!title || !projectId) {
      return res.status(400).json({ error: 'Title and projectId are required' });
    }

    // Verify project exists
    const project = await Project.findByPk(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // If assignedTo is provided, verify user exists
    if (assignedTo) {
      const user = await User.findByPk(assignedTo);
      if (!user) {
        return res.status(404).json({ error: 'Assigned user not found' });
      }
    }

    const newTask = await Task.create({
      title,
      description,
      status: status || 'todo',
      priority: priority || 'medium',
      dueDate,
      projectId,
      assignedTo: assignedTo || null
    });

    // Fetch the task again with user association
    const populatedTask = await Task.findByPk(newTask.id, {
      include: [
        { model: Project, attributes: ['id', 'name'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email', 'avatarColor'] }
      ]
    });

    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT (update) a task
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, assignedTo } = req.body;
    const task = await Task.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Validate user if being changed
    if (assignedTo !== undefined && assignedTo !== null) {
      const user = await User.findByPk(assignedTo);
      if (!user) {
        return res.status(404).json({ error: 'Assigned user not found' });
      }
    }

    await task.update({
      title: title !== undefined ? title : task.title,
      description: description !== undefined ? description : task.description,
      status: status !== undefined ? status : task.status,
      priority: priority !== undefined ? priority : task.priority,
      dueDate: dueDate !== undefined ? dueDate : task.dueDate,
      assignedTo: assignedTo !== undefined ? assignedTo : task.assignedTo
    });

    // Fetch refreshed task with assignee association
    const populatedTask = await Task.findByPk(task.id, {
      include: [
        { model: Project, attributes: ['id', 'name'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email', 'avatarColor'] }
      ]
    });

    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    await task.destroy();
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
