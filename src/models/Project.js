const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
    {
        projectName: {
            type: String,
            required: [true, "Project name is required"],
            trim: false,
            maxLength: 250
        },
        description: {
            type: String,
            trim: false,
            maxLength: 2000,
            default: ''
        },
        priority: {
            type: String,
            enum: ['Low', 'Medium', 'High', 'Urgent'],
            required: [true, 'Project priority is required']
        },
        status: {
            type: String,
            enum: ['Started', 'Not Started'],
            required: [true, 'Project status is required']
        },
        startDate: {
            type: Date,
            required: [function () {
                return this.status === 'Started';
            }, 'Start date is required']
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
    },
    { timestamps: true }
);



module.exports = mongoose.model('Project', ProjectSchema);



