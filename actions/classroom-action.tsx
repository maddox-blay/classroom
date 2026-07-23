"use server";

import { createClassroom, getClassByIdWithMemberCount } from "@/services/classroom-service";
import { classroomSchema, classroomValues, classroomIdSchema } from "@/schemas/classroom-schema";

export async function createClass(formData: classroomValues) {
    const parsedData = classroomSchema.safeParse(formData);

    if (!parsedData.success) {
        return {
            success: false as const,
            errors: parsedData.error.flatten().fieldErrors,
        };
    }

    const { name } = parsedData.data;
    const classroom = await createClassroom(name);

    return {
        success: true as const,
        data: classroom,
    };
}

export async function getClassroomDetails(id: string) {
    const parsed = classroomIdSchema.safeParse(id);

    if (!parsed.success) {
        return { success: false as const, error: "Invalid classroom ID" };
    }

    const classroom = await getClassByIdWithMemberCount(parsed.data);

    if (!classroom) {
        return { success: false as const, error: "Classroom not found" };
    }

    return {
        success: true as const,
        data: {
            id: classroom.id,
            name: classroom.name,
            code: classroom.code,
            memberCount: classroom._count.enrollments,
        },
    };
}