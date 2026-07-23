import z from "zod";

export const classroomSchema = z.object({
    name: z
        .string()
        .min(1, "classroom must have a name"),

});

export type classroomValues = z.infer<typeof classroomSchema>;

export const classroomIdSchema = z.string().cuid({
    message: "Invalid classroom ID",
});