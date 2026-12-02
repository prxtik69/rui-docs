"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
    const { setTheme, resolvedTheme } = useTheme()

    return (
        <button
            type="button"
            className="icon-button theme-toggle"
            aria-label="Toggle light or dark theme"
            title="Toggle light or dark theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
            <Moon size={17} className="theme-moon" aria-hidden="true" />
            <Sun size={18} className="theme-sun" aria-hidden="true" />
        </button>
    )
}
