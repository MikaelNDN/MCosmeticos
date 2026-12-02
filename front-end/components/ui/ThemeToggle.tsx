"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { flushSync } from "react-dom";

export function ThemeToggle() {
    const { theme, resolvedTheme, setTheme } = useTheme();
    const currentTheme = resolvedTheme ?? theme ?? "dark";
    const isDark = currentTheme === "dark";

    const handleToggle = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const proximoTema = isDark ? "light" : "dark";

        if (
            !document.startViewTransition ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            setTheme(proximoTema);
            return;
        }

        const rect = e.currentTarget.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        const raioMaximo = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        const transition = document.startViewTransition(() => {
            flushSync(() => {
                setTheme(proximoTema);
            });
        });

        await transition.ready;

        document.documentElement.animate(
            {
                clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${raioMaximo}px at ${x}px ${y}px)`,
                ],
            },
            {
                duration: 500,
                easing: "ease-in-out",
                pseudoElement: "::view-transition-new(root)",
            }
        );
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            className="p-2 rounded-full text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40 transition-all duration-200 flex items-center justify-center cursor-pointer"
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            title={isDark ? "Alternar para Modo Claro" : "Alternar para Modo Escuro"}
        >
            {isDark ? (
                <Sun className="w-4 h-4 text-amber-300/90 transition-transform duration-300 hover:rotate-45" />
            ) : (
                <Moon className="w-4 h-4 text-zinc-600 transition-transform duration-300 hover:-rotate-12" />
            )}
        </button>
    );
}