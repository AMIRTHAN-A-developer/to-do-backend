const { success } = require('zod');
const Personal = require('../models/Personal');
const mongoose = require('mongoose');


const GetPersonalTask = async (req, res) => {
    try {
        const task = await Personal.find({
            User: req.user.id
        });

        return res.status(200).json({
            success: true,
            data: task,
            message: "Task fetched Successfully"
        })
    } catch(err) {
        return res.status(400).json({
            success: false,
            hasError: true,
            data: null,
            message: 'Failed to fetch Tasks'
        })
    }
};

const CreatePersonalTask = async (req, res) => {
    try {
        const { Title, Description, Priority, Deadline, StartDate, EndDate} = req.body;
        const User = req.user.id;

        if(Deadline === 'Yes' && StartDate && EndDate && new Date(EndDate) < new Date(StartDate)) {
            return res.status(400).json({
                success: false,
                message: ['EndDate cannot be before StartDate']
            })
        }

        const task = await Personal.create({
            User,
            Title,
            Description,
            Priority,
            Deadline,
            StartDate: Deadline === 'Yes' ? StartDate : undefined,
            EndDate: Deadline === 'Yes' ? EndDate : undefined
        });

        res.status(201).json({ success: true, message: "Personal Task created Succesfully", data: task});

    } catch(err) {
        if(err.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: Object.values(err.errors).map((e) => e.message),
            })
        }

        return res.status(500).json({
            success: false,
            hasError: true,
            message: "Failed to create Personal Task"
        });
    }
};


const UpdatePersonalTask = async(req,res) => {
    try {

        const { id } = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success: false,
                message: 'Invalid Task Found'
            });
        }

        const { Title, Description, Priority, Deadline, StartDate, EndDate } = req.body;
        console.log('PUT lookup -> task id:', id, '| user id from token:', req.user.id);

        const task = await Personal.findOne({ _id: id, User: req.user.id});

        if( !task ) {
            return res.status(400).json({
                success: false,
                message: "Personal Task not found"
            });
        }

        task.Title = Title;
        task.Description = Description;
        task.Priority = Priority;
        task.Deadline = Deadline;
        task.StartDate = Deadline === 'Yes' ? StartDate : undefined;
        task.EndDate = Deadline === 'Yes' ? EndDate : undefined;

        await task.save();

        return res.status(200).json({
            success: true,
            message: "Task Updated Successfully",
            data: task
        });

    } catch (err) {
        if(err.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: Object.values(err.errors).map((e) => e.message),
            })
        }

        return res.status(500).json({
            success: false,
            hasError: true,
            message: 'Failed to update Personal Task'
        });
    }
};

const DeletePersonalTask = async (req, res) => {
    try {
        const { id } = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: 'Invalid Task Found' });
        }

        // Scoped to the signed-in user so nobody can delete someone else's task.
        const task = await Personal.findOneAndDelete({ _id: id, User: req.user.id });
        if(!task) {
            return res.status(404).json({ success: false, message: 'Personal Task not found' });
        }

        return res.status(200).json({ success: true, message: 'Task Deleted Successfully' });
    } catch (err) {
        return res.status(500).json({
            success: false,
            hasError: true,
            message: 'Failed to delete Personal Task'
        });
    }
};

module.exports = { CreatePersonalTask, UpdatePersonalTask, GetPersonalTask, DeletePersonalTask }

