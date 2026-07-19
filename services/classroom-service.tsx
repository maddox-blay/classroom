"use server"
import prisma from "@/lib/prisma"

export async function createClassroom(name: string) {
    let classroom = await prisma.classroom.findUnique({
        where: { name: name }
    });

    if (classroom) {
        throw new Error("classroom already exists")
    }

    classroom = await prisma.classroom.create({
        data: {
            name,
        }
    })
    return classroom
}

export async function getAllClassrooms() {
    return (
        await prisma.classroom.findMany()
    );
}

export async function getClassByName(name: string) {
    return (await prisma.classroom.findUnique({
        where: { name: name }
    })
    );
}