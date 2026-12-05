const mongoose = require('mongoose');

const PersonalSchema = new mongoose.Schema(
    {
        User: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required']
        },
        Title : {
            type: String,
            required: [true, 'TaskTitle is required'],
            trim: false,
            maxLength: 250
        },
        Description: {
            type: String,
            required: [true, 'Description is required'],
            trim: false,
            maxLength: 2000,
            default: ''
        },
        Priority: {
            type: String,
            enum: ['Low', 'High', 'Medium', 'Urgent'],
            required: [true, 'Task Priority is Required']
        },
        Deadline: {
            type: String,
            enum: ['Yes', 'No'],
            required: [true, 'Task Deadline is Required']
        },
        // Dates only apply when Deadline is 'Yes'. StartDate is then required, EndDate is optional.
        StartDate: {
            type: Date,
            required: [ function () {
                return this.Deadline === 'Yes';
            }, 'Task StartDate is required']
        },
        EndDate: {
            type: Date
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('PersonalTasks', PersonalSchema);

