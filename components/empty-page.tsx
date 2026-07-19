import { Book } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NewClassForm } from "./create-class-form"
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyPage() {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Book />
                </EmptyMedia>
                <EmptyTitle>No Classrooms Yet</EmptyTitle>
                <EmptyDescription>
                    You haven&apos;t created or joined any classrooms yet. Get started by creating or joining
                    your first classroom.
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2">
                <NewClassForm />
                <Button variant="outline">Join Clasroom</Button>
            </EmptyContent>
        </Empty>
    )
}
