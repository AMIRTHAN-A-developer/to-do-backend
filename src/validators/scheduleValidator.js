const { z } = require('zod');

const ScheduleSchema = z.object({
  title: z
    .string({ required_error: 'title is required' })
    .trim()
    .min(1, 'title cannot be empty')
    .max(2500, 'title must be at most 2500 characters'),

  description: z
    .string({ required_error: 'description is required' })
    .trim()
    .min(1, 'description cannot be empty')
    .max(3000, 'description must be at most 3000 characters'),

  priority: z.enum(['Low', 'Medium', 'High', 'Urgent'], {
    errorMap: () => ({ message: 'priority must be Low, Medium, High or Urgent' }),
  }),

  scheduledTime: z
    .string({ required_error: 'scheduledTime is required' })
    .datetime({ message: 'scheduledTime must be an ISO 8601 date-time' })
    .refine((v) => new Date(v) > new Date(), {
      message: 'scheduledTime must be in the future',
    }),
});


const updateScheduleSchema = ScheduleSchema;


module.exports = { ScheduleSchema, updateScheduleSchema };
