"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Receipt } from "lucide-react";
import { Transaction } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import Link from "next/link";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const recent = transactions.slice(0, 5);

  if (recent.length === 0) {
    return (
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border">
        <EmptyState
          icon={Receipt}
          title="Belum ada transaksi"
          description="Mulai catat pemasukan dan pengeluaran Anda"
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3 }}
      className="bg-white dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Transaksi Terbaru</h3>
        <Link href="/transactions/" className="text-xs text-primary-600 dark:text-primary-400 font-medium">
          Lihat Semua
        </Link>
      </div>
      <div className="divide-y divide-light-border dark:divide-dark-border">
        {recent.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="px-5 py-3.5 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center",
                  t.type === "income"
                    ? "bg-emerald-50 dark:bg-emerald-900/10"
                    : "bg-red-50 dark:bg-red-900/10"
                )}
              >
                {t.type === "income" ? (
                  <ArrowUpRight size={18} className="text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <ArrowDownRight size={18} className="text-red-600 dark:text-red-400" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{t.description}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{formatDate(t.date)} · {t.category}</p>
              </div>
            </div>
            <p
              className={cn(
                "text-sm font-semibold",
                t.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
              )}
            >
              {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
