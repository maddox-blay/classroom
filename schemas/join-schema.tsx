import { z } from "zod";

export const joinClassroomSchema = z.object({
    code: z
        .string()
        .min(6, "Classroom code must be 6 characters")
        .max(6, "Classroom code must be 6 characters")
        .toUpperCase(),
});

export type JoinClassroomValues = z.infer<typeof joinClassroomSchema>;