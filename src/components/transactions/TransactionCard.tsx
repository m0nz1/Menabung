"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Trash2 } from "lucide-react";
import { Transaction } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TransactionCardProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
  delay?: number;
}

export default function TransactionCard({ transaction, onDelete, delay = 0 }: TransactionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className="bg-white dark:bg-dark-card rounded-2xl p-4 border border-light-border dark:border-dark-border shadow-sm dark:shadow-none flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
            transaction.type === "income"
              ? "bg-emerald-50 dark:bg-emerald-900/10"
              : "bg-red-50 dark:bg-red-900/10"
          )}
        >
          {transaction.type === "income" ? (
            <ArrowUpRight size={18} className="text-emerald-600 dark:text-emerald-400" />
          ) : (
            <ArrowDownRight size={18} className="text-red-600 dark:text-red-400" />
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900 dark:text-white">{transaction.description}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 font-medium">
              {transaction.category}
            </span>
            <span className="text-xs text-slate-400">{formatDate(transaction.date)}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <p
          className={cn(
            "text-sm font-bold",
            transaction.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
          )}
        >
          {transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount)}
        </p>
        <button
          onClick={() => onDelete(transaction.id)}
          className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-300 hover:text-red-500 transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}
