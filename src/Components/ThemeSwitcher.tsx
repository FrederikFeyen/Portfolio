// app/components/ThemeSwitcher.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {Button} from "@nextui-org/react";

export function ThemeSwitcher() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const handleThemeChange = (newTheme: "light" | "dark") => {
        if (newTheme !== theme) {
            setTheme(newTheme);
        }
    };

    return (
        <div>
            {theme === "light" ? (
                <Button color="default" variant="ghost" onClick={() => handleThemeChange("dark")}>Dark Mode</Button>
            ) : (
                <Button color="default"  variant="ghost" onClick={() => handleThemeChange("light")}>Light Mode</Button>
            )}
        </div>
    );
}
