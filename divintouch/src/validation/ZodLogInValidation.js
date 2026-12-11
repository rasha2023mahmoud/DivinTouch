import * as z from "zod";
const LoginSchema = z.object({
    firstName: z.string().min(1, "Enter your first name"),
    lastName: z.string().min(1, "Enter your last name"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

export { LoginSchema };