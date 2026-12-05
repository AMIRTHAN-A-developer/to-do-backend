const { z } = require("zod");

const createProjectSchema = z.object({
    projectName: z.string().trim().min(1, "Project name is required").max(150),
    description: z.string().trim().max(2000).optional(),
    priority: z.enum(['Low', 'Medium', 'High', 'Urgent'], "Invalid priority"),
    status: z.enum(['Started', 'Not Started'], "Invalid status"),
    startDate: z.coerce.date().optional(),
}).refine((data) => data.status !== 'Started' || data.startDate, {
    message: "Start date is required when status is Started",
    path: ["startDate"],
});

const updateProjectSchema = createProjectSchema;

module.exports = { createProjectSchema, updateProjectSchema };
