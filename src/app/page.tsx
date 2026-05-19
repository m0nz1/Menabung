"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useData } from "@/hooks/useData";
import { useToast } from "@/hooks/useToast";
import Header from "@/components/layout/Header";
import StatsCard from "@/components/dashboard/StatsCard";
import Chart from "@/components/dashboard/Chart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import SavingsProgress from "@/components/dashboard/SavingsProgress";
import FloatingActionButton from "@/components/ui/FloatingActionButton";
import Toast from "@/components/ui/Toast";
import AddTransactionModal from "@/components/transactions/AddTransactionModal";
import { PiggyBank, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const {
    data,
    isLoaded,
    totalIncome,
    totalExpense,
    totalSavings,
    addTransaction,
    deleteTransaction,
  } = useData();
  const { toasts, addToast, removeToast } = useToast();
  const [showAddModal, setShowAddModal] = useState(false);

  if (!isLoaded) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-16 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
          <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        </div>
        <div className="h-40 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
      </div>
    );
  }

  const balance = totalIncome - totalExpense;

  return (
    <div className="space-y-4">
      <Header
        title="Dashboard"
        subtitle={`Selamat datang, ${data.profile.name.split(" ")[0]}`}
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-5 text-white shadow-lg shadow-primary-500/20"
      >
        <div className="flex items-center gap-2 mb-1">
          <Wallet size={16} className="text-primary-200" />
          <span className="text-xs font-medium text-primary-100">Total Saldo</span>
        </div>
        <p className="text-2xl font-bold">{formatCurrency(balance)}</p>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={14} className="text-emerald-300" />
            <span className="text-xs text-primary-100">+{formatCurrency(totalIncome)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <TrendingDown size={14} className="text-red-300" />
            <span className="text-xs text-primary-100">-{formatCurrency(totalExpense)}</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        <StatsCard title="Total Tabungan" amount={totalSavings} type="savings" delay={0.1} />
        <StatsCard title="Pemasukan" amount={totalIncome} type="income" delay={0.15} />
        <StatsCard title="Pengeluaran" amount={totalExpense} type="expense" delay={0.2} />
        <StatsCard title="Sisa Saldo" amount={balance} type="balance" delay={0.25} />
      </div>

      <Chart transactions={data.transactions} />

      <SavingsProgress goals={data.savingsGoals} />

      <RecentTransactions transactions={data.transactions} />

      <FloatingActionButton onClick={() => setShowAddModal(true)} />

      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(t) => {
          addTransaction(t);
          addToast("Transaksi berhasil ditambahkan", "success");
        }}
        savingsGoals={data.savingsGoals}
      />

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
