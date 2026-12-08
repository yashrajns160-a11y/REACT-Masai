
"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function useTheme() {
    return useContext(ThemeContext);
}

export default function ThemeProvider({ children }) {
    const [isDark, setIsDark] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);

    // 1. Load saved theme from localStorage
    useEffect(() => {
        const savedTheme = localStorage.getItem("isDark");

        if (savedTheme !== null) {
            setIsDark(savedTheme === "true");
        }

        setIsLoaded(true);
    }, []);

    // 2. Save theme and update HTML class
    useEffect(() => {
        if (!isLoaded) return;

        localStorage.setItem("isDark", String(isDark));

        if (isDark) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [isDark, isLoaded]);

    // 3. Toggle theme
    function toggleTheme() {
        setIsDark((prev) => !prev);
    }

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
