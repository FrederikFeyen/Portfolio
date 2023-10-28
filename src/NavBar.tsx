import { Navbar, NavbarContent, NavbarItem, NavbarMenuToggle} from '@nextui-org/react'
import { NavLink } from "react-router-dom";
import { ThemeSwitcher } from "./Components/ThemeSwitcher.tsx";
import { CSSProperties, FunctionComponent, useState } from "react";

const NavBar: FunctionComponent = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const activeStyle: CSSProperties = {
        color: "#49DE73",
    };

    const chooseStyle = ({ isActive }: { isActive: boolean }): CSSProperties => {
        return isActive ? activeStyle : {};
    };

    return (
        <Navbar>

            <NavbarContent className="hidden sm:flex gap-4" justify="start">
                <NavbarItem>
                    <NavLink to={"/"} style={chooseStyle} color="foreground">
                        Home
                    </NavLink>
                </NavbarItem>
                <NavbarItem>
                    <NavLink to={"/AboutMe"} style={chooseStyle} color="foreground">
                        About Me
                    </NavLink>
                </NavbarItem>
                <NavbarItem>
                    <NavLink to={"/Projects"} style={chooseStyle} color="foreground">
                        Projects
                    </NavLink>
                </NavbarItem>
                <NavbarItem>
                    <NavLink to={"/Contact"} style={chooseStyle} color="foreground">
                        Contact
                    </NavLink>
                </NavbarItem>
            </NavbarContent>
            <NavbarContent className="sm:hidden" justify="start">
                <NavbarMenuToggle
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    onClick={toggleMenu}
                />
            </NavbarContent>
            {isMenuOpen && (
                <NavbarContent className="sm:hidden">
                    <NavbarItem>
                        <NavLink to={"/"} style={chooseStyle} color="foreground">
                            Home
                        </NavLink>
                    </NavbarItem>
                    <NavbarItem>
                        <NavLink to={"/AboutMe"} style={chooseStyle} color="foreground">
                            About Me
                        </NavLink>
                    </NavbarItem>
                    <NavbarItem>
                        <NavLink to={"/Projects"} style={chooseStyle} color="foreground">
                            Projects
                        </NavLink>
                    </NavbarItem>
                    <NavbarItem>
                        <NavLink to={"/Contact"} style={chooseStyle} color="foreground">
                            Contact
                        </NavLink>
                    </NavbarItem>
                </NavbarContent>
            )}
            <NavbarContent justify="end">
                <NavbarItem>
                    <ThemeSwitcher />
                </NavbarItem>
            </NavbarContent>
        </Navbar>
    );
};

export default NavBar;
