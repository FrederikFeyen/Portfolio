import {Navbar, NavbarContent, NavbarItem} from "@nextui-org/react";
import {NavLink} from 'react-router-dom'
import {Providers} from './Components/providers.tsx'
import {ThemeSwitcher} from './Components/ThemeSwitcher.tsx'
import {CSSProperties, FunctionComponent} from 'react'


const NavBar: FunctionComponent = () => {
    const activeStyle: CSSProperties = {
        color: '#49DE73',
    }

    const chooseStyle = ({isActive}: { isActive: boolean }): CSSProperties => {
        return isActive ? activeStyle : {}
    }
    return (
        <Navbar>
            <NavbarContent className="hidden sm:flex gap-4" justify="center">
                <NavbarItem>
                    <NavLink to={'/'} style={chooseStyle} color="foreground">
                        Home
                    </NavLink>
                </NavbarItem>
                <NavbarItem >
                    <NavLink to={'/AboutMe'}  style={chooseStyle} color="foreground">
                        About Me
                    </NavLink>
                </NavbarItem>
                <NavbarItem>
                    <NavLink to={'/Projects'}  style={chooseStyle} color="foreground">
                        Projects
                    </NavLink>
                </NavbarItem>
            </NavbarContent>
                <NavbarContent justify="end">
                    <NavbarItem>   <Providers><ThemeSwitcher/></Providers> </NavbarItem>
                </NavbarContent>

        </Navbar>
    );
}

export default NavBar
