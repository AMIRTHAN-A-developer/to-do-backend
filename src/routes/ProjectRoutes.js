const express = require('express');
const { createProject, GetAllProjects, updateProjectTask, deleteProjectTask } = require('../controllers/projectController');
const ProtectAPI = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createProjectSchema, updateProjectSchema } = require('../validators/projectValidator');

const router = express.Router();

router.get('/', ProtectAPI, GetAllProjects);
router.post('/', ProtectAPI, validate(createProjectSchema), createProject);
router.put('/:id', ProtectAPI, validate(updateProjectSchema), updateProjectTask);
router.delete('/:id', ProtectAPI, deleteProjectTask);

module.exports = router;