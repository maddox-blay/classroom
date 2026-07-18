import { ArrowUpRightIcon, Book } from "lucide-react"

import { Button } from "@/components/ui/button"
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
                <Button>Create Classroom</Button>
                <Button variant="outline">Join Clasroom</Button>
            </EmptyContent>
            <Button variant="link" className="text-muted-foreground" size="sm" nativeButton={false} render={<a href="#">Learn More <ArrowUpRightIcon /></a>} />
        </Empty>
    )
}
