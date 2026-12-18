import { z } from "zod";

export const registrationSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(1, "Full name is required")
        .min(3, "Min length is 3"),

    email: z
        .string()
        .min(1, "Email is required")
        .regex(/^\S+@\S+\.\S+$/, "Invalid email"),

    password: z
        .string()
        .min(1, "Password is required")
        .min(8, "Min length is 8")
        .regex(/[A-Z]/, "One uppercase letter required")
        .regex(/[0-9]/, "One number required"),

    terms: z.literal(true, {
        error: "You must accept the terms and conditions",
    }),
});

export type RegistrationData = z.infer<
    typeof registrationSchema
>;