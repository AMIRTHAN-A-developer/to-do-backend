const mongoose = require('mongoose');

const DailyTaskSchema = new mongoose.Schema(
    {
        User: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required']
        },
        Task: {
            type: String,
            required: [true, 'Task is required'],
            trim: true,
            maxLength: 300
        }
    }
);


module.exports = mongoose.model('DailyTasks', DailyTaskSchema);

