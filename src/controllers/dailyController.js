const Daily = require('../models/Daily');
const mongoose = require('mongoose');

const CreateDailyTask =async (req, res) => {
    try {
        const { Task } = req.body;
        const User = req.user.id;
        console.log("User ID", User);
        const task = await Daily.create({
            User: User,
            Task
        });

        return res.json({
            success: true,
            data: task,
            message: "Task created Sccessfully"
        });

    } catch(err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: Object.values(err.errors).map((e) => e.message),
            })
        }

        return res.status(500).json({
            success: false,
            hasError: true,
            message: "Failed to create Task"
        });
    }
};


const GetDailyTask = async (req, res) => {
    try {
        const task = await Daily.find({
            User: req.user.id
        });

        return res.status(200).json({
            success: true,
            data: task,
            message: "User task fetched successfully"
        });

    } catch(err){
        return res.status(400).json({
            success: false,
            hasError: true,
            data: null,
            message: err
        })
    }
}

const DeleteDailyTask = async (req, res) => {
    try {
        const { id } = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                hasError: true,
                message: "Invalid Task ID found!"
            })
        };

        const task = await Daily.findOneAndDelete({ _id: id, User: req.user.id });

        if(!task){
            return res.status(404).json({
                success: false,
                hasError: true,
                message: "Task not found"
            })
        };

        return res.status(200).json({
            success: true,
            hasError: false,
            message: "Task deleted successfully"
        });
        
    } catch(err) {
        return res.status(500).json({
            success: true,
            hasError: true,
            messagr: 'Failed to deleted task'
        })
    }
}


module.exports = { CreateDailyTask, GetDailyTask, DeleteDailyTask };