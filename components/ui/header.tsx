import LogoutButton from "./logout-button";
import { ModeToggle } from "./theme-button";
import { ButtonGroup, ButtonGroupSeparator } from "./button-group";
import { BreadcrumbNav } from "./breadcrumbnav";

function Header() {

    return (
        <header className="w-full py-7 flex items-center justify-between">
            <BreadcrumbNav />
            <ButtonGroup>
                <ButtonGroup>
                    <ModeToggle />
                </ButtonGroup>
                <ButtonGroupSeparator />
                <ButtonGroup>
                    <LogoutButton />
                </ButtonGroup>
            </ButtonGroup>

        </header>
    )
}

export { Header };