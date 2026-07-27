const Task = require('../models/Task');

/* ─── Helper: build filter query from request ────────────────────────── */
function buildFilter(query) {
  const filter = {};

  // Text search
  if (query.search && query.search.trim()) {
    filter.$text = { $search: query.search.trim() };
  }

  // Status filter
  if (query.status && ['pending', 'completed'].includes(query.status)) {
    filter.status = query.status;
  }

  // Priority filter
  if (query.priority && ['high', 'medium', 'low'].includes(query.priority)) {
    filter.priority = query.priority;
  }

  return filter;
}

/* ─── Helper: build sort option from request ─────────────────────────── */
function buildSort(sortParam) {
  switch (sortParam) {
    case 'oldest':
      return { createdAt: 1 };
    case 'priority':
      return { priority: 1, createdAt: -1 }; // high → low natural string order works: h < l < m — we fix in aggregation below
    case 'dueDate':
      return { dueDate: 1, createdAt: -1 };
    case 'newest':
    default:
      return { createdAt: -1 };
  }
}

/* ─── Dashboard / Index ──────────────────────────────────────────────── */
exports.getDashboard = async (req, res) => {
  try {
    const filter = buildFilter(req.query);
    const sort = buildSort(req.query.sort);

    // Pagination
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = 12;
    const skip = (page - 1) * limit;

    const [tasks, totalCount, stats] = await Promise.all([
      Task.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      Task.countDocuments(filter),
      Task.aggregate([
        {
          $facet: {
            total: [{ $count: 'count' }],
            completed: [{ $match: { status: 'completed' } }, { $count: 'count' }],
            pending: [{ $match: { status: 'pending' } }, { $count: 'count' }],
            highPriority: [{ $match: { priority: 'high', status: 'pending' } }, { $count: 'count' }],
            overdue: [
              {
                $match: {
                  status: 'pending',
                  dueDate: { $lt: new Date(), $ne: null },
                },
              },
              { $count: 'count' },
            ],
          },
        },
      ]),
    ]);

    const raw = stats[0];
    const dashboardStats = {
      total: raw.total[0]?.count || 0,
      completed: raw.completed[0]?.count || 0,
      pending: raw.pending[0]?.count || 0,
      highPriority: raw.highPriority[0]?.count || 0,
      overdue: raw.overdue[0]?.count || 0,
    };

    const totalPages = Math.ceil(totalCount / limit);

    // Recent activity — last 5 updated tasks
    const recentActivity = await Task.find()
      .sort({ updatedAt: -1 })
      .limit(5)
      .lean();

    res.render('index', {
      tasks,
      stats: dashboardStats,
      query: req.query,
      pagination: { page, totalPages, totalCount },
      recentActivity,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    req.flash('error', 'Failed to load tasks. Please try again.');
    res.render('index', {
      tasks: [],
      stats: { total: 0, completed: 0, pending: 0, highPriority: 0, overdue: 0 },
      query: {},
      pagination: { page: 1, totalPages: 0, totalCount: 0 },
      recentActivity: [],
    });
  }
};

/* ─── Create Task (form page) ────────────────────────────────────────── */
exports.getCreateTask = (req, res) => {
  res.render('create');
};

/* ─── Create Task (POST) ─────────────────────────────────────────────── */
exports.postCreateTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    await Task.create({
      title,
      description,
      priority,
      dueDate: dueDate || null,
    });
    req.flash('success', 'Task created successfully!');
    res.redirect('/');
  } catch (error) {
    console.error('Create task error:', error);
    req.flash('error', error.message || 'Failed to create task.');
    res.redirect('/tasks/create');
  }
};

/* ─── View Task ──────────────────────────────────────────────────────── */
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).lean();
    if (!task) {
      req.flash('error', 'Task not found.');
      return res.redirect('/');
    }
    res.render('show', { task });
  } catch (error) {
    console.error('View task error:', error);
    req.flash('error', 'Failed to load task.');
    res.redirect('/');
  }
};

/* ─── Edit Task (form page) ──────────────────────────────────────────── */
exports.getEditTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).lean();
    if (!task) {
      req.flash('error', 'Task not found.');
      return res.redirect('/');
    }
    res.render('edit', { task });
  } catch (error) {
    console.error('Edit task error:', error);
    req.flash('error', 'Failed to load task for editing.');
    res.redirect('/');
  }
};

/* ─── Update Task (PUT) ──────────────────────────────────────────────── */
exports.putUpdateTask = async (req, res) => {
  try {
    const { title, description, priority, status, dueDate } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, priority, status, dueDate: dueDate || null },
      { new: true, runValidators: true }
    );
    if (!task) {
      req.flash('error', 'Task not found.');
      return res.redirect('/');
    }
    req.flash('success', 'Task updated successfully!');
    res.redirect(`/tasks/${task._id}`);
  } catch (error) {
    console.error('Update task error:', error);
    req.flash('error', error.message || 'Failed to update task.');
    res.redirect(`/tasks/${req.params.id}/edit`);
  }
};

/* ─── Toggle Complete (PATCH) ────────────────────────────────────────── */
exports.patchToggleComplete = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      req.flash('error', 'Task not found.');
      return res.redirect('/');
    }
    task.status = task.status === 'completed' ? 'pending' : 'completed';
    await task.save();
    req.flash(
      'success',
      task.status === 'completed' ? 'Task marked as completed!' : 'Task marked as pending.'
    );
    res.redirect('back');
  } catch (error) {
    console.error('Toggle complete error:', error);
    req.flash('error', 'Failed to toggle task status.');
    res.redirect('/');
  }
};

/* ─── Delete Task (DELETE) ───────────────────────────────────────────── */
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      req.flash('error', 'Task not found.');
      return res.redirect('/');
    }
    req.flash('success', 'Task deleted successfully!');
    res.redirect('/');
  } catch (error) {
    console.error('Delete task error:', error);
    req.flash('error', 'Failed to delete task.');
    res.redirect('/');
  }
};

/* ─── API: Task stats (for AJAX) ─────────────────────────────────────── */
exports.apiGetStats = async (req, res) => {
  try {
    const stats = await Task.aggregate([
      {
        $facet: {
          total: [{ $count: 'count' }],
          completed: [{ $match: { status: 'completed' } }, { $count: 'count' }],
          pending: [{ $match: { status: 'pending' } }, { $count: 'count' }],
          highPriority: [{ $match: { priority: 'high', status: 'pending' } }, { $count: 'count' }],
          overdue: [
            {
              $match: {
                status: 'pending',
                dueDate: { $lt: new Date(), $ne: null },
              },
            },
            { $count: 'count' },
          ],
        },
      },
    ]);

    const raw = stats[0];
    res.json({
      total: raw.total[0]?.count || 0,
      completed: raw.completed[0]?.count || 0,
      pending: raw.pending[0]?.count || 0,
      highPriority: raw.highPriority[0]?.count || 0,
      overdue: raw.overdue[0]?.count || 0,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};
