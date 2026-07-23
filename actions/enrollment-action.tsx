"use server"
import { NewEnrollmentInput, newEnrollmentSchema } from "@/schemas/enrollment-schema";
import { createEnrollment } from "@/services/enrollment-service";
import { auth } from "@/auth";
import { getClassByCode } from "@/services/classroom-service";


export async function joinClassroom(code: string) {

    const session = await auth();

    if (!session?.user?.id) {
        throw new Error("Not authenticated");
    }


    const classroom = await getClassByCode(code);


    if (!classroom) {
        throw new Error("Classroom not found");
    }


    return createEnrollment(
        session.user.id,
        classroom.id,
        "STUDENT"
    );
}

export async function createNewEnrollment(input: NewEnrollmentInput) {
    const session = await auth();
    if (!session?.user?.id) throw new Error("Not authenticated");

    const { classroomId, role } = newEnrollmentSchema.parse(input);
    return createEnrollment(session.user.id, classroomId, role);
}