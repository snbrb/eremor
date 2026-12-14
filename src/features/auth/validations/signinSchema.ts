import { z } from "zod";

// schema for the form
export const signinSchema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .regex(/^\S+@\S+\.\S+$/, "Invalid email"),

    password: z
        .string()
        .min(1, "Password is required"),
});

// get the type of schema
export type SigninData = z.infer<
    typeof signinSchema
>;