"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useData } from "@/hooks/useData";
import { Search, PiggyBank, Receipt, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { formatCurrency, formatDate, calculateProgress } from "@/lib/utils";
import { cn } from "@/lib/utils";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import EmptyState from "@/components/ui/EmptyState";

export default function SearchPage() {
  const { data, isLoaded } = useData();
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"savings" | "transactions">("savings");

  if (!isLoaded) {
    return (
      <div className="space-y-4 animate-pulse pt-4">
        <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        <div className="h-40 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
      </div>
    );
  }

  const savingsResults = data.savingsGoals.filter((g) =>
    g.name.toLowerCase().includes(query.toLowerCase()) ||
    g.category.toLowerCase().includes(query.toLowerCase())
  );

  const transactionResults = data.transactions.filter((t) =>
    t.description.toLowerCase().includes(query.toLowerCase()) ||
    t.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-40 bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-xl pt-4 pb-2">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Cari</h1>
        <div className="relative">
          <Search size={18} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Cari ${activeTab === "savings" ? "tabungan" : "transaksi"}...`}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-white dark:bg-dark-card text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
          />
        </div>
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => setActiveTab("savings")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
              activeTab === "savings"
                ? "bg-primary-600 text-white"
                : "bg-white dark:bg-dark-card text-slate-500 dark:text-slate-400 border border-light-border dark:border-dark-border"
            )}
          >
            <PiggyBank size={14} />
            Tabungan
          </button>
          <button
            onClick={() => setActiveTab("transactions")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
              activeTab === "transactions"
                ? "bg-primary-600 text-white"
                : "bg-white dark:bg-dark-card text-slate-500 dark:text-slate-400 border border-light-border dark:border-dark-border"
            )}
          >
            <Receipt size={14} />
            Transaksi
          </button>
        </div>
      </div>

      {activeTab === "savings" && (
        <div className="space-y-3">
          {savingsResults.length === 0 && query && (
            <EmptyState icon={Search} title="Tidak ditemukan" description={`Tidak ada tabungan dengan kata kunci "${query}"`} />
          )}
          {savingsResults.map((goal, i) => (
            <Card key={goal.id} delay={i * 0.05}>
              <div className="flex gap-3 p-4">
                <img
                  src={goal.thumbnail}
                  alt={goal.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{goal.name}</h3>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 font-medium">
                        {goal.category}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-primary-600 dark:text-primary-400">
                      {calculateProgress(goal.currentAmount, goal.targetAmount)}%
                    </span>
                  </div>
                  <ProgressBar progress={calculateProgress(goal.currentAmount, goal.targetAmount)} showLabel={false} />
                  <div className="flex justify-between mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span>{formatCurrency(goal.currentAmount)}</span>
                    <span>{formatCurrency(goal.targetAmount)}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "transactions" && (
        <div className="space-y-2.5">
          {transactionResults.length === 0 && query && (
            <EmptyState icon={Search} title="Tidak ditemukan" description={`Tidak ada transaksi dengan kata kunci "${query}"`} />
          )}
          {transactionResults.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="bg-white dark:bg-dark-card rounded-2xl p-4 border border-light-border dark:border-dark-border flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center",
                    t.type === "income" ? "bg-emerald-50 dark:bg-emerald-900/10" : "bg-red-50 dark:bg-red-900/10"
                  )}
                >
                  {t.type === "income" ? (
                    <ArrowUpRight size={16} className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <ArrowDownRight size={16} className="text-red-600 dark:text-red-400" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{t.description}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{formatDate(t.date)} · {t.category}</p>
                </div>
              </div>
              <p className={cn("text-sm font-semibold", t.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400")}>
                {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
