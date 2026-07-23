import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
} from "@/components/ui/card"
import { Badge } from "./ui/badge"
import { ComputerIcon } from "lucide-react"
import Link from "next/link"
import { Prisma } from "@/app/generated/prisma/client";

type ClassroomWithData = Prisma.ClassroomGetPayload<{
    include: {
        enrollments: true;
        _count: {
            select: {
                enrollments: true;
            };
        };
    };
}>;


function CourseCard({ classroom }: { classroom: ClassroomWithData }) {
    const enrollment = classroom.enrollments?.[0];

    return (
        <Link className="w-full max-w-xs" href={`/classroom/${classroom.id}`}>
            <Card size="sm">
                <CardHeader>
                    <ComputerIcon />

                    <CardTitle className="font-bold">
                        {classroom.name}
                    </CardTitle>

                    <CardDescription>
                        5 courses · {classroom._count.enrollments} students
                    </CardDescription>

                    <CardAction>
                        <Badge variant="outline">
                            {enrollment?.role ?? "Student"}
                        </Badge>
                    </CardAction>
                </CardHeader>

                <CardFooter>
                    <span>
                        Enrolled on:{" "}
                        {enrollment
                            ? enrollment.createdAt.toLocaleDateString()
                            : "N/A"}
                    </span>
                </CardFooter>
            </Card>
        </Link>
    );
}

export { CourseCard }