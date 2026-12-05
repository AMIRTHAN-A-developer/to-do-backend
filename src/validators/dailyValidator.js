const { z } = require('zod');

const createDailyTaskSchema = z.object({
    Task: z
        .string({ message: "Task is required" })
        .trim()
        .min(1, "Task is required")
        .max(300, "Task must be at most 300 characters"),
});

const updateDailyTaskSchema = createDailyTaskSchema;

module.exports = { createDailyTaskSchema, updateDailyTaskSchema };