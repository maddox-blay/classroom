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

function CourseCard() {
    return (
        <Card size="sm" className="w-full max-w-xs">
            <CardHeader>
                <ComputerIcon />
                <CardTitle className="font-bold">CE 300</CardTitle>
                <CardDescription>5 courses . 123 students</CardDescription>
                <CardAction><Badge variant="outline">Admin</Badge></CardAction>
            </CardHeader>
            <CardFooter>
                <span>Enrolled on: 21/05/26</span>
            </CardFooter>
        </Card>
    )
}

export { CourseCard }