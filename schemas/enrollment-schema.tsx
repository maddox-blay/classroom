import { z } from "zod";
import { Role } from "@/app/generated/prisma/enums";

export const enrollmentSchema = z.object({
    userId: z.string().cuid(), // adjust to .uuid() if your User id uses uuid() instead
    classroomId: z.string().cuid(), // same note — match whatever @default() your Classroom.id uses
    role: z.nativeEnum(Role),
});

export type EnrollmentInput = z.infer<typeof enrollmentSchema>;

export const newEnrollmentSchema = enrollmentSchema.omit({ userId: true });
export type NewEnrollmentInput = z.infer<typeof newEnrollmentSchema>;