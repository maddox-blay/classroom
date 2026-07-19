import { createClassroom } from "@/services/classroom-service";
import { classroomSchema, classroomValues } from "@/schemas/classroom-schema";

export default async function createClass(formData: classroomValues) {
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
        data: classroom
    };
}