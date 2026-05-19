"use client";

import { motion } from "framer-motion";
import { Calendar, Trash2 } from "lucide-react";
import { SavingsGoal } from "@/types";
import { formatCurrency, calculateProgress, formatDate } from "@/lib/utils";
import ProgressBar from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

interface SavingsCardProps {
  goal: SavingsGoal;
  onDelete: (id: string) => void;
  delay?: number;
}

export default function SavingsCard({ goal, onDelete, delay = 0 }: SavingsCardProps) {
  const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
  const isCompleted = progress >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "bg-white dark:bg-dark-card rounded-2xl border overflow-hidden",
        "border-light-border dark:border-dark-border shadow-sm dark:shadow-none",
        isCompleted && "border-emerald-200 dark:border-emerald-800/50"
      )}
    >
      <div className="relative h-32 overflow-hidden">
        <img
          src={goal.thumbnail}
          alt={goal.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <span className="inline-block px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-md text-white text-[10px] font-medium mb-1">
              {goal.category}
            </span>
            <h3 className="text-white font-semibold text-sm leading-tight">{goal.name}</h3>
          </div>
          {isCompleted && (
            <span className="px-2 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-bold">
              Selesai
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Calendar size={12} />
            <span>{formatDate(goal.deadline)}</span>
          </div>
          <button
            onClick={() => onDelete(goal.id)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            {formatCurrency(goal.currentAmount)}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            dari {formatCurrency(goal.targetAmount)}
          </span>
        </div>
        <ProgressBar progress={progress} />
      </div>
    </motion.div>
  );
}
