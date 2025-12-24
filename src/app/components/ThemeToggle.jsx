"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("theme");
      if (stored) {
        setTheme(stored);
      } else {
        setTheme("system");
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const apply = (t) => {
      const isDark = t === "dark" || (t === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    };
    apply(theme);
    try {
      if (theme === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch {}

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => theme === "system" && apply("system");
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, [mounted, theme]);

  if (!mounted) {
    return (
      <div className="w-32 h-10 rounded-full bg-card border border-default animate-pulse" />
    );
  }

  return (
    <div className="inline-flex items-center gap-2">
      <div className="relative inline-flex p-1 rounded-full glass-card">
        <button
          aria-label="Light mode"
          className={`px-3 py-2 rounded-full transition-all duration-200 flex items-center justify-center ${
            theme === "light" 
              ? "gradient-accent text-white shadow-user" 
              : "text-muted hover:text-default hover:bg-[var(--bg-secondary)]"
          }`}
          onClick={() => setTheme("light")}
        >
          <Sun className="w-4 h-4" />
        </button>
        <button
          aria-label="System"
          className={`px-3 py-2 rounded-full transition-all duration-200 flex items-center justify-center ${
            theme === "system" 
              ? "gradient-accent text-white shadow-user" 
              : "text-muted hover:text-default hover:bg-[var(--bg-secondary)]"
          }`}
          onClick={() => setTheme("system")}
        >
          <Monitor className="w-4 h-4" />
        </button>
        <button
          aria-label="Dark mode"
          className={`px-3 py-2 rounded-full transition-all duration-200 flex items-center justify-center ${
            theme === "dark" 
              ? "gradient-accent text-white shadow-user" 
              : "text-muted hover:text-default hover:bg-[var(--bg-secondary)]"
          }`}
          onClick={() => setTheme("dark")}
        >
          <Moon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}


