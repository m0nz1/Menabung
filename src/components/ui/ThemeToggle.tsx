"use client";

import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative w-12 h-7 rounded-full transition-colors duration-300 flex items-center p-1",
        theme === "dark" ? "bg-primary-600" : "bg-slate-200"
      )}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "w-5 h-5 rounded-full flex items-center justify-center shadow-sm",
          theme === "dark" ? "bg-slate-900" : "bg-white"
        )}
        style={{
          marginLeft: theme === "dark" ? "20px" : "0px",
        }}
      >
        {theme === "dark" ? (
          <Moon size={12} className="text-primary-400" />
        ) : (
          <Sun size={12} className="text-amber-500" />
        )}
      </motion.div>
    </button>
  );
}
