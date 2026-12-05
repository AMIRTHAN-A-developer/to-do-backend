const express = require('express');
const { CreateDailyTask, GetDailyTask, DeleteDailyTask } = require('../controllers/dailyController');
const ProtectAPI = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createDailyTaskSchema, updateDailyTaskSchema } = require('../validators/dailyValidator');

const router = express.Router();

router.get('/', ProtectAPI, GetDailyTask)
router.post('/', ProtectAPI, validate(createDailyTaskSchema), CreateDailyTask);
router.delete("/:id", ProtectAPI, DeleteDailyTask);

module.exports = router;