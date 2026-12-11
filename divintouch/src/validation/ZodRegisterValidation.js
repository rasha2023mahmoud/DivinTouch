import * as z from "zod";
const registerSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    phone: z.string().min(12, "Phone number must be at least 12 characters"),
    email: z.string().min(1, "Email is required").email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters long")
        .max(100, "Password must be at most 100 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,100}$/,
            "Password must include lowercase, uppercase, number, and special characters"),
    confirmPassword: z.string().min(1, "Confirm your password")
        .min(8, "Confirm password must be at least 8 characters")
        .max(100, "Confirm password must be at most 100 charactars")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Password dose not match",
    path: ["confirmPassword"]
});

export { registerSchema }