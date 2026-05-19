"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useData } from "@/hooks/useData";
import { useToast } from "@/hooks/useToast";
import Header from "@/components/layout/Header";
import TransactionCard from "@/components/transactions/TransactionCard";
import AddTransactionModal from "@/components/transactions/AddTransactionModal";
import FloatingActionButton from "@/components/ui/FloatingActionButton";
import Toast from "@/components/ui/Toast";
import EmptyState from "@/components/ui/EmptyState";
import { Receipt, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TransactionsPage() {
  const { data, isLoaded, addTransaction, deleteTransaction, updateSavingsGoal } = useData();
  const { toasts, addToast, removeToast } = useToast();
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");

  if (!isLoaded) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-16 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        <div className="space-y-3">
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        </div>
      </div>
    );
  }

  const filtered = filter === "all" 
    ? data.transactions 
    : data.transactions.filter((t) => t.type === filter);

  const handleAddTransaction = (t: Parameters<typeof addTransaction>[0]) => {
    addTransaction(t);
    if (t.savingsId && t.type === "income") {
      const goal = data.savingsGoals.find((g) => g.id === t.savingsId);
      if (goal) {
        updateSavingsGoal(t.savingsId, {
          currentAmount: goal.currentAmount + t.amount,
        });
      }
    }
    addToast("Transaksi berhasil ditambahkan", "success");
  };

  return (
    <div className="space-y-4">
      <Header title="Transaksi" subtitle="Riwayat pemasukan dan pengeluaran Anda" />

      <div className="flex gap-2">
        {(["all", "income", "expense"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "flex-1 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5",
              filter === f
                ? f === "income"
                  ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                  : f === "expense"
                  ? "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800"
                  : "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-800"
                : "bg-white dark:bg-dark-card text-slate-500 dark:text-slate-400 border border-light-border dark:border-dark-border"
            )}
          >
            {f === "income" && <ArrowUpRight size={14} />}
            {f === "expense" && <ArrowDownRight size={14} />}
            {f === "all" ? "Semua" : f === "income" ? "Pemasukan" : "Pengeluaran"}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border">
          <EmptyState
            icon={Receipt}
            title="Belum ada transaksi"
            description="Tambahkan transaksi pertama Anda dengan menekan tombol +"
          />
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((t, i) => (
            <TransactionCard
              key={t.id}
              transaction={t}
              onDelete={(id) => {
                deleteTransaction(id);
                addToast("Transaksi dihapus", "info");
              }}
              delay={i * 0.03}
            />
          ))}
        </div>
      )}

      <FloatingActionButton onClick={() => setShowAddModal(true)} />

      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddTransaction}
        savingsGoals={data.savingsGoals}
      />

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
