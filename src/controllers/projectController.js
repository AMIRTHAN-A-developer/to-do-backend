const Projects = require('../models/Project');
const mongoose = require('mongoose');


const GetAllProjects = async(req, res) => {
    try {
        const task = await Projects.find({
           createdBy: req.user.id
        });

        return res.status(200).json({
            success: true,
            data: task,
            message: "Task fetched Successfully"
        });

    } catch (err) {
        return res.status(400).json({
            success: false,
            hasError: true,
            data: null,
            message: "Failed to fetch Task"
        })
    }
};


const createProject = async (req, res) => {
    try {
        const { projectName, description, priority, status, startDate } = req.body;

        const project = await Projects.create({
            projectName,
            description,
            priority,
            status,
            startDate: status === "Started" ? startDate : undefined,
            createdBy: req.user.id,
        });

        res.status(201).json({ success: true, message: "Project created Successfully", data: project });
    } catch(err) {
        if(err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map((e) => e.message);
            return res.status(400).json({ success: false, errors });
        }
        return res.status(500).json({ success: false, hasError: true, message: 'Failed to create Project' });
    }
};

const updateProjectTask = async(req,res) => {
    try {

        const { id } = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success: false,
                message: 'Invalid Task Found'
            });
        }

        const { projectName, description, priority, status, startDate } = req.body;
        console.log('PUT lookup -> task id:', id, '| user id from token:', req.user.id);

        const task = await Projects.findOne({ _id: id, createdBy: req.user.id});

        if( !task ) {
            return res.status(400).json({
                success: false,
                message: "Task not found"
            });
        }

        task.projectName = projectName;
        task.description = description;
        task.priority = priority;
        task.status = status;
        task.startDate = status === 'Started' ? startDate : undefined;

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



const deleteProjectTask = async(req, res) => {
    try {
        const { id } = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                hasError: true,
                message: "Invalid task found"
            });
        };

        const task = await Projects.findOneAndDelete({ _id: id, createdBy: req.user.id });

        if(!task) {
            return res.status(404).json({
                success: false,
                hasError: true,
                message: "Project Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            hasError: false,
            message: "Task deleted successfully"
        });
    } catch(err) {
        return res.status(500).json({
            success: false,
            hasError: true,
            message: "Internel server error"
        });
    }
};


module.exports = { createProject,  updateProjectTask, GetAllProjects, deleteProjectTask};


