const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// API (must be before :id routes)
router.get('/api/stats', taskController.apiGetStats);

// Create
router.get('/create', taskController.getCreateTask);
router.post('/', taskController.postCreateTask);

// Read
router.get('/:id', taskController.getTask);

// Edit
router.get('/:id/edit', taskController.getEditTask);

// Update
router.put('/:id', taskController.putUpdateTask);

// Toggle complete
router.patch('/:id/toggle', taskController.patchToggleComplete);

// Delete
router.delete('/:id', taskController.deleteTask);

module.exports = router;
