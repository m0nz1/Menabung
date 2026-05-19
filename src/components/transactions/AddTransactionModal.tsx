"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import { Transaction, SavingsGoal } from "@/types";

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (transaction: Omit<Transaction, "id">) => void;
  savingsGoals: SavingsGoal[];
}

const incomeCategories = ["Gaji", "Freelance", "Tabungan", "Investasi", "Hadiah", "Lainnya"];
const expenseCategories = ["Makanan", "Transportasi", "Hunian", "Belanja", "Hiburan", "Kesehatan", "Pendidikan", "Lainnya"];

export default function AddTransactionModal({ isOpen, onClose, onAdd, savingsGoals }: AddTransactionModalProps) {
  const [type, setType] = useState<"income" | "expense">("income");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Gaji");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [savingsId, setSavingsId] = useState("");

  const categories = type === "income" ? incomeCategories : expenseCategories;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description || !date) return;
    onAdd({
      type,
      amount: Number(amount),
      description,
      category,
      date,
      savingsId: savingsId || undefined,
    });
    setAmount("");
    setDescription("");
    setCategory(type === "income" ? "Gaji" : "Makanan");
    setDate(new Date().toISOString().split("T")[0]);
    setSavingsId("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Tambah Transaksi">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => { setType("income"); setCategory("Gaji"); }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              type === "income"
                ? "bg-white dark:bg-dark-card text-emerald-600 shadow-sm"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Pemasukan
          </button>
          <button
            type="button"
            onClick={() => { setType("expense"); setCategory("Makanan"); }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              type === "expense"
                ? "bg-white dark:bg-dark-card text-red-600 shadow-sm"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Pengeluaran
          </button>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Nominal
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="500000"
            className="w-full px-3.5 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Keterangan
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Gaji Bulan Mei"
            className="w-full px-3.5 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Kategori
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Tanggal
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
              required
            />
          </div>
        </div>
        {type === "income" && savingsGoals.length > 0 && (
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Masukkan ke Tabungan (Opsional)
            </label>
            <select
              value={savingsId}
              onChange={(e) => setSavingsId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
            >
              <option value="">Tidak masuk tabungan</option>
              {savingsGoals.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>
        )}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors mt-2"
        >
          Simpan Transaksi
        </button>
      </form>
    </Modal>
  );
}
