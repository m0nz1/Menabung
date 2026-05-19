"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FABProps {
  onClick: () => void;
  className?: string;
}

export default function FloatingActionButton({ onClick, className }: FABProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={cn(
        "fixed bottom-20 right-4 z-40 w-14 h-14 rounded-full",
        "bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-500/30",
        "flex items-center justify-center transition-colors",
        className
      )}
    >
      <Plus size={24} strokeWidth={2.5} />
    </motion.button>
  );
}
