"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { createNewEnrollment } from "@/actions/enrollment-action"
import { Role } from "@/app/generated/prisma/enums"
import { PlusIcon } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { classroomSchema, classroomValues } from "@/schemas/classroom-schema"
import createClass from "@/actions/classroom-action"

export function NewClassForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const [open, setOpen] = useState(false)
    const router = useRouter()

    const form = useForm<classroomValues>({
        resolver: zodResolver(classroomSchema),
        defaultValues: {
            name: '',
        }
    })

    async function onSubmit(data: classroomValues) {
        const result = await createClass(data);

        if (!result.success) {
            if (result.errors.name) {
                toast.error(result.errors.name[0]);
            }
            return;
        }

        try {
            await createNewEnrollment({
                classroomId: result.data.id,
                role: Role.ADMIN,
            });
        } catch (e) {
            toast.error("Classroom created, but enrollment failed");
            return;
        }

        toast.success("Classroom created");
        form.reset();
        setOpen(false);
        router.refresh();
    }


    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger render={<Button><PlusIcon data-icon="inline-start" />Create Classroom</Button>} />
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>create Classroom</DialogTitle>
                        <DialogDescription>
                            Enter your class details below to create classroom
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup>
                            <Field>
                                <FieldLabel >name</FieldLabel>
                                <Input
                                    id="name"
                                    aria-invalid={!!form.formState.errors.name}
                                    placeholder="CE-300"
                                    required
                                    {...form.register("name")}
                                />
                                {form.formState.errors.name && (
                                    <FieldError errors={[form.formState.errors.name]} />
                                )}
                            </Field>
                            <Field>
                                <Button type="submit">Save</Button>
                                <Button variant="outline" type="button">
                                    join with code
                                </Button>
                            </Field>
                        </FieldGroup>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}