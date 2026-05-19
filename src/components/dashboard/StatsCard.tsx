"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  amount: number;
  type: "income" | "expense" | "balance" | "savings";
  delay?: number;
}

const config = {
  income: {
    icon: TrendingUp,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-900/10",
    border: "border-emerald-100 dark:border-emerald-900/20",
  },
  expense: {
    icon: TrendingDown,
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-900/10",
    border: "border-red-100 dark:border-red-900/20",
  },
  balance: {
    icon: Wallet,
    color: "text-primary-600 dark:text-primary-400",
    bg: "bg-primary-50 dark:bg-primary-900/10",
    border: "border-primary-100 dark:border-primary-900/20",
  },
  savings: {
    icon: PiggyBank,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-900/10",
    border: "border-violet-100 dark:border-violet-900/20",
  },
};

export default function StatsCard({ title, amount, type, delay = 0 }: StatsCardProps) {
  const { icon: Icon, color, bg, border } = config[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className={cn(
        "bg-white dark:bg-dark-card rounded-2xl p-4 border",
        "shadow-sm dark:shadow-none transition-colors",
        border
      )}
    >
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", bg)}>
        <Icon size={20} className={color} />
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{title}</p>
      <p className={cn("text-lg font-bold mt-0.5", color)}>
        {formatCurrency(amount)}
      </p>
    </motion.div>
  );
}
