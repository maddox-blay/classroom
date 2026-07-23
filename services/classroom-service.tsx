import prisma from "@/lib/prisma";
import { generateClassroomCode } from "@/lib/code-generator";

async function generateUniqueClassroomCode() {
    let code = generateClassroomCode();

    let existing = await prisma.classroom.findUnique({
        where: { code },
    });

    while (existing) {
        code = generateClassroomCode();
        existing = await prisma.classroom.findUnique({
            where: { code },
        });
    }

    return code;
}

export async function createClassroom(name: string) {
    const code = await generateUniqueClassroomCode();
    const classroom = await prisma.classroom.create({
        data: { name, code },
    });
    return classroom;
}

export async function getAllClassrooms() {
    return await prisma.classroom.findMany({
        include: {
            enrollments: true,
            _count: {
                select: { enrollments: true },
            },
        },
    });
}

export async function getClassroomsByUserId(userId: string) {
    return await prisma.classroom.findMany({
        where: {
            enrollments: {
                some: { userId },
            },
        },
        include: {
            enrollments: {
                where: { userId },
            },
            _count: {
                select: { enrollments: true },
            },
        },
    });
}

export async function getClassByCode(code: string) {
    return await prisma.classroom.findUnique({
        where: { code },
    });
}

export async function getClassById(id: string) {
    return await prisma.classroom.findUnique({
        where: { id },
    });
}

// NEW — needed for Feature 1's details page only. Nothing else changed.
export async function getClassByIdWithMemberCount(id: string) {
    return await prisma.classroom.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            code: true,
            _count: {
                select: { enrollments: true },
            },
        },
    });
}

export async function joinClassroom(code: string, userId: string) {
    const classroom = await prisma.classroom.findUnique({
        where: { code },
    });

    if (!classroom) {
        throw new Error("Classroom not found");
    }

    const existingEnrollment = await prisma.enrollment.findUnique({
        where: {
            userId_classroomId: {
                userId,
                classroomId: classroom.id,
            },
        },
    });

    if (existingEnrollment) {
        throw new Error("Already joined this classroom");
    }

    const enrollment = await prisma.enrollment.create({
        data: {
            userId,
            classroomId: classroom.id,
            role: "STUDENT",
        },
    });

    return enrollment;
}