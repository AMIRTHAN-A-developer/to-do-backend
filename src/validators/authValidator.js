const { z } = require("zod");

const registerSchema = z.object({
    name: z.string().trim().min(2, "Name must be st least 2 characters").max(30),
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    password: z.string().
              min(8, "Password must be atleast 8 characters")
              .regex(/[A-Za-z]/, "Password must contain a letter")
              .regex(/[0-9]/, "Password must contain a number"),
    confirmPassword: z.string(),
}) .refine((data) => data.password === data.confirmPassword, {
    message: "Password does not match",
    path: ["confirmPassword"]
});


const loginSchema = z.object({
    email: z.string().trim().toLowerCase().email("Invalid email Address"),
    password: z.string().min(1, "Password is required")
})

module.exports = { registerSchema, loginSchema };