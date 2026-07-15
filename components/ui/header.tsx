import { cn } from "@/lib/utils";
import { LogOutIcon, MoonIcon, HomeIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button"
import { ModeToggle } from "./theme-button";
import { ButtonGroup, ButtonGroupSeparator } from "./button-group";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

function Header() {
    return (
        <header className="w-full py-7 flex items-center justify-between">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink render={<Link href="/" />}><HomeIcon /></BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink render={<Link href="/components" />}>
                            Components
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <ButtonGroup>
                <ButtonGroup>
                    <ModeToggle />
                </ButtonGroup>
                <ButtonGroupSeparator />
                <ButtonGroup>
                    <Button variant="destructive">
                        Logout
                        <LogOutIcon data-icon="inline-end" />
                    </Button>
                </ButtonGroup>
            </ButtonGroup>

        </header>
    )
}

export { Header };