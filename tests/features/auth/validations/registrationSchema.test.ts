import { describe, it, expect } from "vitest";
import {registrationSchema} from "../../../../src/features/auth/validations/registrationSchema";
import { z } from "zod";

const validData = {
    fullName: "Sarah",
    email: "test@example.com",
    password: "Password123",
    terms: true,
};

describe("Registration Schema", () => {
    it( "test schema with rough values", () => {
        const schema = z.object({
            name: z.string(),
            age: z.number(),
            gender: z.boolean(),
        });

        // can we define custom schema in zod
        // before validation we want to e.g preprocess it like

        type DataObject = z.infer<
            typeof schema
        >;

        const data   = {
            'name': 'Jon',
            'age': 10,
            'gender': 'male',
        };

        const valid = schema.safeParse(data);
        console.log(valid.data, valid.error,);
    });

    it("should accept valid registration data", () => {

        const result = registrationSchema.safeParse(validData);

        expect(result.success).toBe(true);
    });

    it("Should reject an empty name.", () => {
        const result = registrationSchema.safeParse({
            ...validData, 'fullName': '',
        });

        expect(result.success).toBe(false);
    });

    it("Should reject an invalid email.", () => {
        const data = {
            fullName: "Sarah",
            email: "test.com",
            password: "Password123",
            terms: true,
        };

        const result = registrationSchema.safeParse({
            ...validData,
            'email': 'test.com',
        });

        expect(result.success).toBe(false);
    });
    it("Should reject a short password.", () => {

        const result = registrationSchema.safeParse({
            ...validData,
            'password': 'Password',
        });

        expect(result.success).toBe(false);
    });
    it("Should reject a password without an uppercase letter.", () => {
        const result = registrationSchema.safeParse({
            ...validData,
            'password': 'password123',
        });

        expect(result.success).toBe(false);
    });




    it("Should reject unaccepted terms.", () => {
        const result = registrationSchema.safeParse({
            ...validData,
            'terms': false,
        });

        expect(result.success).toBe(false);
    });

});