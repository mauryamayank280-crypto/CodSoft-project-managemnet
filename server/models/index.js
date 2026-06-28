import sequelize from '../config/database.js';
import User from './User.js';
import Project from './Project.js';
import Task from './Task.js';

// Setup relationships
Project.hasMany(Task, {
  foreignKey: 'projectId',
  onDelete: 'CASCADE'
});
Task.belongsTo(Project, {
  foreignKey: 'projectId'
});

User.hasMany(Task, {
  foreignKey: 'assignedTo'
});
Task.belongsTo(User, {
  as: 'assignee',
  foreignKey: 'assignedTo'
});

export async function seedDatabase() {
  const userCount = await User.count();
  if (userCount > 0) {
    return; // database already has data
  }

  console.log('Database empty. Seeding initial data...');

  // 1. Create Users
  const users = await User.bulkCreate([
    { name: 'Alice Vance', email: 'alice@example.com', avatarColor: '#ec4899' },
    { name: 'Bob Smith', email: 'bob@example.com', avatarColor: '#f59e0b' },
    { name: 'Charlie Day', email: 'charlie@example.com', avatarColor: '#10b981' },
    { name: 'David Miller', email: 'david@example.com', avatarColor: '#3b82f6' },
    { name: 'Emma Watson', email: 'emma@example.com', avatarColor: '#8b5cf6' }
  ]);

  // Helper for dynamic relative dates
  const today = new Date();
  const getRelativeDateString = (daysOffset) => {
    const d = new Date();
    d.setDate(today.getDate() + daysOffset);
    return d.toISOString().split('T')[0];
  };

  // 2. Create Projects
  const p1 = await Project.create({
    name: 'Acme Redesign Website',
    description: 'Redesign corporate website using a modern stack, glassmorphic layout, and fast responses.',
    startDate: getRelativeDateString(-5),
    endDate: getRelativeDateString(15),
    status: 'active'
  });

  const p2 = await Project.create({
    name: 'Mobile App Release',
    description: 'Develop and test native iOS and Android application with real-time project sync.',
    startDate: getRelativeDateString(2),
    endDate: getRelativeDateString(30),
    status: 'planning'
  });

  const p3 = await Project.create({
    name: 'Database Optimization',
    description: 'Migrate legacy databases, add index caching, and optimize query latency.',
    startDate: getRelativeDateString(-20),
    endDate: getRelativeDateString(-2),
    status: 'completed'
  });

  // 3. Create Tasks
  // Project 1 Tasks
  await Task.bulkCreate([
    {
      title: 'Design visual style and layouts',
      description: 'Create visual style guides and Figma mockups for desktop and mobile layouts.',
      status: 'done',
      priority: 'high',
      dueDate: getRelativeDateString(-2),
      projectId: p1.id,
      assignedTo: users[0].id // Alice
    },
    {
      title: 'Develop React frontend components',
      description: 'Implement core styling, layout grids, components, and sidebar navigation.',
      status: 'in_progress',
      priority: 'high',
      dueDate: getRelativeDateString(4),
      projectId: p1.id,
      assignedTo: users[4].id // Emma
    },
    {
      title: 'Integrate REST APIs and DB connectivity',
      description: 'Connect frontend views with Node.js Express controllers and write DB sync logic.',
      status: 'todo',
      priority: 'medium',
      dueDate: getRelativeDateString(8),
      projectId: p1.id,
      assignedTo: users[1].id // Bob
    },
    {
      title: 'Write automated tests and debug',
      description: 'Add integration tests, unit test suite, and run system validation checks.',
      status: 'todo',
      priority: 'low',
      dueDate: getRelativeDateString(12),
      projectId: p1.id,
      assignedTo: users[2].id // Charlie
    }
  ]);

  // Project 2 Tasks
  await Task.bulkCreate([
    {
      title: 'Define app architecture & navigation',
      description: 'Set up app entry point, state coordinators, routing flow, and authentication boilerplate.',
      status: 'todo',
      priority: 'medium',
      dueDate: getRelativeDateString(5),
      projectId: p2.id,
      assignedTo: users[3].id // David
    },
    {
      title: 'Create design assets and icons',
      description: 'Produce high resolution assets, vector icons, and cover artwork for app store submissions.',
      status: 'todo',
      priority: 'low',
      dueDate: getRelativeDateString(10),
      projectId: p2.id,
      assignedTo: users[0].id // Alice
    }
  ]);

  // Project 3 Tasks
  await Task.bulkCreate([
    {
      title: 'Audit database query logs',
      description: 'Find slow queries, check index coverage, and outline action plan for optimizations.',
      status: 'done',
      priority: 'high',
      dueDate: getRelativeDateString(-15),
      projectId: p3.id,
      assignedTo: users[1].id // Bob
    },
    {
      title: 'Apply index fields and configure caching',
      description: 'Implement Sequelize index fields, set up query caching, and verify load times.',
      status: 'done',
      priority: 'high',
      dueDate: getRelativeDateString(-5),
      projectId: p3.id,
      assignedTo: users[2].id // Charlie
    }
  ]);

  console.log('Database seeded successfully!');
}

export { User, Project, Task };
