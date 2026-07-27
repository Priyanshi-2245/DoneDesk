const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Dashboard / home
router.get('/', taskController.getDashboard);

module.exports = router;
