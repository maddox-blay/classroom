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

function CourseCard({ name }: { name: string }) {
    return (
        <Link className="w-full max-w-xs" href={"/classroom"}>
            <Card size="sm">
                <CardHeader>
                    <ComputerIcon />
                    <CardTitle className="font-bold">{name}</CardTitle>
                    <CardDescription>5 courses . 123 students</CardDescription>
                    <CardAction><Badge variant="outline">Admin</Badge></CardAction>
                </CardHeader>
                <CardFooter>
                    <span>Enrolled on: 21/05/26</span>
                </CardFooter>
            </Card>
        </Link>
    )
}

export { CourseCard }