import * as z from "zod";
 
export const signupSchema = {
    body: z.object({
        name: z.string({
            error:"Name is required min 3 and max 50" // custom error message
        }).min(3).max(50), // default required  // .optional() for optional
        email: z.email(), // 
        password: z.string().min(6), // 
        confirmPassword: z.string().min(6) // 
    }).superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                message: "Passwords do not match",
                path: ["confirmPassword"]
            });
        }
    })
}