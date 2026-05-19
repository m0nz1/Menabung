"use client";

import { motion } from "framer-motion";
import { Target } from "lucide-react";
import { SavingsGoal } from "@/types";
import { formatCurrency, calculateProgress } from "@/lib/utils";
import ProgressBar from "@/components/ui/ProgressBar";
import EmptyState from "@/components/ui/EmptyState";
import Link from "next/link";

interface SavingsProgressProps {
  goals: SavingsGoal[];
}

export default function SavingsProgress({ goals }: SavingsProgressProps) {
  const activeGoals = goals.slice(0, 3);

  if (activeGoals.length === 0) {
    return (
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border">
        <EmptyState
          icon={Target}
          title="Belum ada target"
          description="Buat target tabungan pertama Anda"
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="bg-white dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Progress Tabungan</h3>
        <Link href="/savings/" className="text-xs text-primary-600 dark:text-primary-400 font-medium">
          Lihat Semua
        </Link>
      </div>
      <div className="p-5 space-y-5">
        {activeGoals.map((goal, i) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <img
                  src={goal.thumbnail}
                  alt={goal.name}
                  className="w-8 h-8 rounded-lg object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/40?text=Tabungan";
                  }}
                />
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{goal.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">
                {calculateProgress(goal.currentAmount, goal.targetAmount)}%
              </span>
            </div>
            <ProgressBar
              progress={calculateProgress(goal.currentAmount, goal.targetAmount)}
              showLabel={false}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
