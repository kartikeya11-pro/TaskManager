const express = require('express');
const router = express.Router();
const { 
  getTasks, 
  getTaskStats, 
  createTask, 
  updateTask, 
  deleteTask 
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

// Protect all task routes
router.use(protect);

// Task routes
router.get('/', getTasks);
router.get('/stats', getTaskStats);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
