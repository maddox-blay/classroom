"use client"

import { useState } from "react"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"

import JoinClassroomForm from "@/components/join-classroom-form"


export default function JoinClassroomDialog() {
    const [open, setOpen] = useState(false)

    return (
        <Dialog
            open={open}
            onOpenChange={setOpen}
        >

            <DialogTrigger
                render={
                    <Button variant={"secondary"}>
                        Join Classroom
                    </Button>
                }
            />

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        Join Classroom
                    </DialogTitle>
                </DialogHeader>

                <JoinClassroomForm
                    onSuccess={() => setOpen(false)}
                />

            </DialogContent>

        </Dialog>
    )
}