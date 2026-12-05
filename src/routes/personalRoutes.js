const express = require('express');
const { CreatePersonalTask, GetPersonalTask, UpdatePersonalTask, DeletePersonalTask } =require('../controllers/PersonalController');
const ProtectAPI = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createPersonalTaskSchema, updatePersonalSchema } = require('../validators/personalValidator');

const router = express.Router();

router.get('/', ProtectAPI, GetPersonalTask);
router.post('/', ProtectAPI, validate(createPersonalTaskSchema), CreatePersonalTask);
router.put('/:id', ProtectAPI, validate(updatePersonalSchema), UpdatePersonalTask);
router.delete('/:id', ProtectAPI, DeletePersonalTask);



module.exports = router;

