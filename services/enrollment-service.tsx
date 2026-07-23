"use server"
import prisma from "@/lib/prisma"
import { Role } from "@/app/generated/prisma/enums";

export async function createEnrollment(userId: string, classroomId: string, role: Role) {
    let enrollment = await prisma.enrollment.findUnique({
        where: {
            userId_classroomId: {
                userId: userId,
                classroomId: classroomId,
            }
        }
    });

    if (enrollment) {
        throw new Error("enrollment already exists")
    }

    enrollment = await prisma.enrollment.create({
        data: {
            userId,
            classroomId,
            role
        }
    })
    return enrollment
}

export async function getAllEnrollments() {
    return (
        await prisma.enrollment.findMany()
    );
}
export async function getEnrollmentsByUserId(userId: string) {
    return await prisma.enrollment.findMany({
        where: {
            userId: userId,
        },
        select: {
            id: true,
            role: true,
            createdAt: true,
            classroom: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });
}

export async function getEnrollmentbyIds(userId: string, classroomId: string) {
    return await prisma.enrollment.findUnique({
        where: {
            userId_classroomId: {
                userId: userId,
                classroomId: classroomId
            }
        },
        select: {
            id: true,
            role: true,
            createdAt: true,
            classroom: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });
}