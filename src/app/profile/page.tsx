"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useData } from "@/hooks/useData";
import { useToast } from "@/hooks/useToast";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Toast from "@/components/ui/Toast";
import Card from "@/components/ui/Card";
import { 
  User, 
  Download, 
  Upload, 
  PiggyBank, 
  Receipt, 
  Target,
  ChevronRight,
  Wallet
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { downloadJSON, importFromFile } from "@/lib/exportImport";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data, isLoaded, totalIncome, totalExpense, totalSavings, updateProfile, importData } = useData();
  const { toasts, addToast, removeToast } = useToast();
  const [name, setName] = useState(data.profile.name);
  const [photo, setPhoto] = useState(data.profile.photo);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isLoaded) {
    return (
      <div className="space-y-4 animate-pulse pt-4">
        <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
      </div>
    );
  }

  const handleSaveProfile = () => {
    updateProfile({ ...data.profile, name, photo });
    addToast("Profil berhasil diperbarui", "success");
  };

  const handleExport = () => {
    downloadJSON(data);
    addToast("Data berhasil di-export", "success");
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importFromFile(file);
      importData(imported);
      setName(imported.profile.name);
      setPhoto(imported.profile.photo);
      addToast("Data berhasil di-restore", "success");
    } catch (err) {
      addToast(err instanceof Error ? err.message : "Gagal restore data", "error");
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const balance = totalIncome - totalExpense;

  return (
    <div className="space-y-4">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profil</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Kelola profil dan data Anda</p>
      </div>

      <Card>
        <div className="p-5 flex flex-col items-center">
          <div className="relative mb-4">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary-200 dark:border-primary-800">
              <img
                src={photo}
                alt="Profile"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(name) + "&background=3b82f6&color=fff";
                }}
              />
            </div>
            <button
              onClick={() => {
                const url = prompt("Masukkan URL foto profil (ImgBB):", photo);
                if (url) setPhoto(url);
              }}
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-md"
            >
              <User size={14} />
            </button>
          </div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-center text-lg font-semibold text-slate-900 dark:text-white bg-transparent border-b border-transparent focus:border-primary-500 focus:outline-none px-2 py-1"
          />
          <button
            onClick={handleSaveProfile}
            className="mt-3 px-4 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-medium transition-colors"
          >
            Simpan Perubahan
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card delay={0.1}>
          <div className="p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/10 flex items-center justify-center mx-auto mb-2">
              <PiggyBank size={20} className="text-primary-600 dark:text-primary-400" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Total Tabungan</p>
            <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">{data.savingsGoals.length}</p>
          </div>
        </Card>
        <Card delay={0.15}>
          <div className="p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-900/10 flex items-center justify-center mx-auto mb-2">
              <Receipt size={20} className="text-violet-600 dark:text-violet-400" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Total Transaksi</p>
            <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">{data.transactions.length}</p>
          </div>
        </Card>
        <Card delay={0.2}>
          <div className="p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 flex items-center justify-center mx-auto mb-2">
              <Wallet size={20} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Saldo</p>
            <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">{formatCurrency(balance)}</p>
          </div>
        </Card>
        <Card delay={0.25}>
          <div className="p-4 text-center">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/10 flex items-center justify-center mx-auto mb-2">
              <Target size={20} className="text-amber-600 dark:text-amber-400" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Target Selesai</p>
            <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
              {data.savingsGoals.filter((g) => g.currentAmount >= g.targetAmount).length}
            </p>
          </div>
        </Card>
      </div>

      <Card delay={0.3}>
        <div className="p-4">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Pengaturan</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                  <User size={16} className="text-slate-500" />
                </div>
                <span className="text-sm text-slate-700 dark:text-slate-300">Tema Gelap</span>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </Card>

      <Card delay={0.35}>
        <div className="p-4">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Backup & Restore</h3>
          <div className="space-y-2">
            <button
              onClick={handleExport}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                  <Download size={16} className="text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Export Data</p>
                  <p className="text-[10px] text-slate-500">Simpan ke file JSON</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-400" />
            </button>

            <label className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                  <Upload size={16} className="text-primary-600 dark:text-primary-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Import Data</p>
                  <p className="text-[10px] text-slate-500">Restore dari file JSON</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-400" />
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </Card>

      <div className="text-center py-6">
        <p className="text-xs text-slate-400">Celengan Modern v1.0</p>
        <p className="text-[10px] text-slate-300 mt-0.5">Data tersimpan di perangkat Anda</p>
      </div>

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
