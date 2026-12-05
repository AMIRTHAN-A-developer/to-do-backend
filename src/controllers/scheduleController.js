const Schedule = require('../models/Schedule');
const mongoose = require('mongoose');


const GetAllScheduledTask = async (req, res) => {
    try {
        const task = await Schedule.find({
            User: req.user.id
        });

        return res.status(200).json({
            success: true,
            data: task,
            message: "Task fetched Successfully"
        });
    } catch(err) {
        return res.status(400).json({
            success: false,
            hasError: true,
            message: "Failed to fetch Task"
        });
    }
};


const scheduleProjects = async (req, res) => {
    try {
        const { title, description, priority, scheduledTime } = req.body;
        const Project = await Schedule.create({
            User: req.user.id,
            Title: title,
            Description: description,
            Priority: priority,
            ScheduledTime: scheduledTime
        });

        res.status(201).json({ success: true, msg: "Scheduled Task created Successfully", data: Project});
    } catch (err) {
        if(err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map((e) => e.message);
            return res.status(400).json({ success: false, errors });
        }
        return res.status(500).json({ success: false, hasError: true, message: 'Failed to create Scheduled Task' });
    }
};


const updateSchedulesProject = async(req,res) => {
    try {

        const { id } = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success: false,
                message: 'Invalid Task Found'
            });
        }

        const { title, description, priority, scheduledTime } = req.body;
        console.log('PUT lookup -> task id:', id, '| user id from token:', req.user.id);

        const task = await Schedule.findOne({ _id: id, User: req.user.id});

        if( !task ) {
            return res.status(400).json({
                success: false,
                message: "Task not found"
            });
        }

        task.Title = title;
        task.Description = description;
        task.Priority = priority;
        task.ScheduledTime = scheduledTime;
        task.User = req.user.id;

        await task.save();

        return res.status(200).json({
            success: true,
            message: "Task Updated Successfully",
            data: task
        });

    } catch(err) {
        if(err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map((e) => e.message);
            return res.status(400).json({ 
                success: false, 
                errors
            });
        }
    

        return res.status(500).json({
            success: false,
            hasError: true,
            message: 'Failed to update the Task'
        });
    }
};


const deleteScheduleTask = async(req,res) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                hasError: true,
                message: 'Invalid Task ID found'
            });
        };


        const task = await Schedule.findOneAndDelete({ _id: id, User: req.user.id });

        if(!task) {
            return res.status(404).json({
                success: false,
                hasError: true,
                message: "Scheduled Task not found"
            })
        };

        return res.status(200).json({
            success: true,
            hasError: false,
            message: "Task deleted Successfuly"
        });

    } catch(err) {
        return res.status(500).json({
            success: false,
            hasError: true,
            message: "Internal server error"
        })
    }
};


module.exports = { scheduleProjects, updateSchedulesProject, GetAllScheduledTask, deleteScheduleTask };