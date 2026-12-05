const { z } = require('zod');

// Dates apply only when Deadline is 'Yes': StartDate is then required, EndDate is optional.
const createPersonalTaskSchema = z.object({
    Title: z.string().trim().min(1, "Title is required").max(250),
    Description: z.string().trim().min(1, "Description is required").max(2000),
    Priority: z.enum(['Low', 'Medium', 'High', 'Urgent'], "Invalid priority"),
    Deadline: z.enum(['Yes', 'No'], "Deadline must be Yes or No"),
    StartDate: z.coerce.date({ message: "Valid start date is required" }).optional(),
    EndDate: z.coerce.date({ message: "Valid end date is required" }).optional(),
})
    .refine((data) => data.Deadline !== 'Yes' || data.StartDate, {
        message: "Start date is required when Deadline is Yes",
        path: ["StartDate"],
    })
    .refine((data) => data.Deadline !== 'Yes' || !data.EndDate || !data.StartDate || data.EndDate >= data.StartDate, {
        message: "EndDate cannot be before StartDate",
        path: ["EndDate"],
    });

const updatePersonalSchema = createPersonalTaskSchema;


module.exports = { createPersonalTaskSchema, updatePersonalSchema };
