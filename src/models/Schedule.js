const mongoose = require('mongoose');


const ScheduleSchema = new mongoose.Schema(
    {
        Title: {
            type: String,
            required: 'Task Title is required',
            maxLength: 2500
        },
        Description: {
            type: String,
            required: 'Description is required',
            maxLength: 3000
        },
        Priority: {
            type: String,
            enum: ['Low', 'Medium', 'High', 'Urgent'],
            required: [true, 'Project priority is required']
        },
        ScheduledTime: {
            type: Date,
            required: true,
        },
        User: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required']
        },
    }
);


module.exports = mongoose.model('Scheduled', ScheduleSchema);