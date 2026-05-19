"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useData } from "@/hooks/useData";
import { useToast } from "@/hooks/useToast";
import Header from "@/components/layout/Header";
import SavingsCard from "@/components/savings/SavingsCard";
import AddSavingsModal from "@/components/savings/AddSavingsModal";
import FloatingActionButton from "@/components/ui/FloatingActionButton";
import Toast from "@/components/ui/Toast";
import EmptyState from "@/components/ui/EmptyState";
import { Target } from "lucide-react";

export default function SavingsPage() {
  const { data, isLoaded, addSavingsGoal, deleteSavingsGoal, updateSavingsGoal } = useData();
  const { toasts, addToast, removeToast } = useToast();
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState("all");

  if (!isLoaded) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-16 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        <div className="grid gap-3">
          <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
          <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        </div>
      </div>
    );
  }

  const categories = ["all", ...new Set(data.savingsGoals.map((g) => g.category))];
  const filteredGoals = filter === "all" 
    ? data.savingsGoals 
    : data.savingsGoals.filter((g) => g.category === filter);

  return (
    <div className="space-y-4">
      <Header title="Target Tabungan" subtitle="Kelola dan pantau progress tabungan Anda" />

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              filter === cat
                ? "bg-primary-600 text-white shadow-sm"
                : "bg-white dark:bg-dark-card text-slate-600 dark:text-slate-400 border border-light-border dark:border-dark-border"
            }`}
          >
            {cat === "all" ? "Semua" : cat}
          </button>
        ))}
      </div>

      {filteredGoals.length === 0 ? (
        <div className="bg-white dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border">
          <EmptyState
            icon={Target}
            title="Belum ada target"
            description="Tambahkan target tabungan pertama Anda dengan menekan tombol +"
          />
        </div>
      ) : (
        <div className="grid gap-3">
          {filteredGoals.map((goal, i) => (
            <SavingsCard
              key={goal.id}
              goal={goal}
              onDelete={(id) => {
                deleteSavingsGoal(id);
                addToast("Target tabungan dihapus", "info");
              }}
              delay={i * 0.05}
            />
          ))}
        </div>
      )}

      <FloatingActionButton onClick={() => setShowAddModal(true)} />

      <AddSavingsModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(goal) => {
          addSavingsGoal(goal);
          addToast("Target tabungan berhasil ditambahkan", "success");
        }}
      />

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
