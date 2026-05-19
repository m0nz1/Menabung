"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  progress: number;
  className?: string;
  barClassName?: string;
  showLabel?: boolean;
}

export default function ProgressBar({
  progress,
  className,
  barClassName,
  showLabel = true,
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className={cn("w-full", className)}>
      <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={cn(
            "h-full rounded-full",
            clampedProgress >= 100
              ? "bg-emerald-500"
              : "bg-primary-500",
            barClassName
          )}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span>{clampedProgress}% tercapai</span>
          {clampedProgress >= 100 && (
            <span className="text-emerald-500 font-medium">Target tercapai!</span>
          )}
        </div>
      )}
    </div>
  );
}
