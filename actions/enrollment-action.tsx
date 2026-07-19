"use server"
import { NewEnrollmentInput, newEnrollmentSchema } from "@/schemas/enrollment-schema";
import { createEnrollment } from "@/services/enrollment-service";
import { auth } from "@/auth";

export async function createNewEnrollment(input: NewEnrollmentInput) {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Not authenticated");

    const { classroomId, role } = newEnrollmentSchema.parse(input);
    return createEnrollment(session.user.id, classroomId, role);
}