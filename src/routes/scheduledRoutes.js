const express = require('express');
const { GetAllScheduledTask, scheduleProjects,updateSchedulesProject, deleteScheduleTask } = require('../controllers/scheduleController');
const ProtectAPI = require('../middleware/auth');
const validate = require('../middleware/validate');
const { ScheduleSchema, updateScheduleSchema } = require('../validators/scheduleValidator');

const router = express.Router();

router.get('/', ProtectAPI, GetAllScheduledTask);
router.post('/', ProtectAPI, validate(ScheduleSchema), scheduleProjects);
router.put('/:id', ProtectAPI, validate(updateScheduleSchema), updateSchedulesProject);
router.delete('/:id', ProtectAPI, deleteScheduleTask);

module.exports = router;