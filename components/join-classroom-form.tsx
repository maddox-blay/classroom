"use client"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    Field,
    FieldLabel,
    FieldError,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
    joinClassroomSchema,
    JoinClassroomValues,
} from "@/schemas/join-schema";

import { joinClassroom } from "@/actions/enrollment-action";

import { toast } from "sonner";

type JoinClassroomFormProps = {
    onSuccess?: () => void;
};


export default function JoinClassroomForm({
    onSuccess
}: JoinClassroomFormProps) {
    const form = useForm<JoinClassroomValues>({
        resolver: zodResolver(joinClassroomSchema),
        defaultValues: {
            code: ""
        }
    });


    async function onSubmit(data: JoinClassroomValues) {
        try {
            await joinClassroom(data.code);

            toast.success("Joined classroom");

            form.reset();

            onSuccess?.();

        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        }
    }

    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
        >

            <Field
                data-invalid={!!form.formState.errors.code}
            >

                <FieldLabel htmlFor="code">
                    Classroom Code
                </FieldLabel>


                <Input
                    id="code"
                    placeholder="ABC123"
                    {...form.register("code")}
                    aria-invalid={!!form.formState.errors.code}
                    onChange={(e) =>
                        form.setValue(
                            "code",
                            e.target.value.toUpperCase()
                        )
                    }
                />


                {form.formState.errors.code && (
                    <FieldError>
                        {form.formState.errors.code.message}
                    </FieldError>
                )}

            </Field>


            <Button type="submit">
                Join Classroom
            </Button>

        </form>
    )
}