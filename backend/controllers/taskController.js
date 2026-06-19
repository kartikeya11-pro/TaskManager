const { Task, sequelize } = require('../models');
const { Op } = require('sequelize');

// @desc    Get all tasks for current user (with search, filter, paginate, sort)
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    const userId = req.user.id;
    const { 
      search = '', 
      status = '', 
      sortBy = 'created_at', 
      order = 'DESC',
      page = 1,
      limit = 6
    } = req.query;

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const offsetNum = (pageNum - 1) * limitNum;

    // Build query conditions
    const whereCondition = {
      user_id: userId
    };

    // Apply status filter
    if (status) {
      whereCondition.status = status;
    }

    // Apply search filter (title or description)
    if (search) {
      whereCondition[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    // Allowed sort columns
    const allowedSortFields = ['title', 'status', 'created_at', 'updated_at'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
    const sortOrder = ['ASC', 'DESC'].includes(order.toUpperCase()) ? order.toUpperCase() : 'DESC';

    // Find and count tasks for pagination
    const { count, rows } = await Task.findAndCountAll({
      where: whereCondition,
      order: [[sortField, sortOrder]],
      limit: limitNum,
      offset: offsetNum
    });

    res.json({
      success: true,
      tasks: rows,
      pagination: {
        totalTasks: count,
        totalPages: Math.ceil(count / limitNum),
        currentPage: pageNum,
        limit: limitNum
      }
    });

  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error, failed to retrieve tasks',
      error: error.message 
    });
  }
};

// @desc    Get dashboard statistics for current user
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = async (req, res) => {
  try {
    const userId = req.user.id;

    // Use sequelize count with group by, or separate counts for simplicity and precision
    const total = await Task.count({ where: { user_id: userId } });
    const pending = await Task.count({ where: { user_id: userId, status: 'Pending' } });
    const inProgress = await Task.count({ where: { user_id: userId, status: 'In Progress' } });
    const completed = await Task.count({ where: { user_id: userId, status: 'Completed' } });

    res.json({
      success: true,
      stats: {
        total,
        pending,
        inProgress,
        completed
      }
    });

  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error, failed to load statistics',
      error: error.message 
    });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  try {
    const { title, description, status = 'Pending' } = req.body;
    const userId = req.user.id;

    // Form Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'Task title is required' 
      });
    }

    if (!description || description.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'Task description is required' 
      });
    }

    if (description.trim().length < 20) {
      return res.status(400).json({ 
        success: false, 
        message: 'Description must be at least 20 characters long' 
      });
    }

    const validStatuses = ['Pending', 'In Progress', 'Completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid status. Must be Pending, In Progress, or Completed' 
      });
    }

    // Create task
    const task = await Task.create({
      title: title.trim(),
      description: description.trim(),
      status,
      user_id: userId
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task
    });

  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error, failed to create task',
      error: error.message 
    });
  }
};

// @desc    Update an existing task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const userId = req.user.id;

    // Find the task
    const task = await Task.findOne({ where: { id, user_id: userId } });
    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found or unauthorized' 
      });
    }

    // Build update object
    const updateData = {};

    if (title !== undefined) {
      if (title.trim() === '') {
        return res.status(400).json({ success: false, message: 'Title cannot be empty' });
      }
      updateData.title = title.trim();
    }

    if (description !== undefined) {
      if (description.trim() === '') {
        return res.status(400).json({ success: false, message: 'Description cannot be empty' });
      }
      if (description.trim().length < 20) {
        return res.status(400).json({ 
          success: false, 
          message: 'Description must be at least 20 characters long' 
        });
      }
      updateData.description = description.trim();
    }

    if (status !== undefined) {
      const validStatuses = ['Pending', 'In Progress', 'Completed'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid status. Must be Pending, In Progress, or Completed' 
        });
      }
      updateData.status = status;
    }

    // Save changes
    await task.update(updateData);

    res.json({
      success: true,
      message: 'Task updated successfully',
      task
    });

  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error, failed to update task',
      error: error.message 
    });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Find the task
    const task = await Task.findOne({ where: { id, user_id: userId } });
    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found or unauthorized' 
      });
    }

    // Delete task
    await task.destroy();

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });

  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error, failed to delete task',
      error: error.message 
    });
  }
};

module.exports = {
  getTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask,
};
