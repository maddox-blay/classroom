"use server"
import prisma from "@/lib/prisma";

export async function getUserByEmail(email: string){
    return (await prisma.user.findUnique({
        where:{email: email}
    })
    );
}

export async function getAllUsers(){
    return (
        await prisma.user.findMany()
    );
}