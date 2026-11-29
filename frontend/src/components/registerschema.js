import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "Name must contain at least 3 characters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must contain at least 8 characters"),
    age: z.coerce.number().min(18, "Age should be minimum 18"),
    phone: z.string().min(10, "Phone number must contain 10 digits").max(10, "Phone number must contain only 10 digits").regex(/^[0-9]+$/, "Phone number must contain only numbers"),
    role: z.enum(["Hotel Manager","Storekeeper","Executive Chef","Kitchen Staff","Purchase Manager"],{
        error: "Please select a valid role"
    }),
    branch: z.string().min(1, "Please select a branch")
});
