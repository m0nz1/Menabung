"use client";

import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { formatCurrency } from "@/lib/utils";
import { Transaction } from "@/types";

interface ChartProps {
  transactions: Transaction[];
}

export default function Chart({ transactions }: ChartProps) {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split("T")[0];
  });

  const data = last7Days.map((date) => {
    const dayTrans = transactions.filter((t) => t.date === date);
    return {
      name: new Date(date).toLocaleDateString("id-ID", { weekday: "short" }),
      income: dayTrans.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0),
      expense: dayTrans.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0),
    };
  });

  const hasData = data.some((d) => d.income > 0 || d.expense > 0);

  if (!hasData) {
    return (
      <div className="bg-white dark:bg-dark-card rounded-2xl p-5 border border-light-border dark:border-dark-border">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Statistik 7 Hari</h3>
        <div className="h-40 flex items-center justify-center text-slate-400 text-sm">
          Belum ada data transaksi
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.2 }}
      className="bg-white dark:bg-dark-card rounded-2xl p-5 border border-light-border dark:border-dark-border"
    >
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Statistik 7 Hari</h3>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barGap={2}>
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
          />
          <YAxis hide />
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "none",
              borderRadius: "12px",
              color: "#fff",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="income" radius={[4, 4, 0, 0]} maxBarSize={24}>
            {data.map((_, i) => (
              <Cell key={`in-${i}`} fill="#10b981" />
            ))}
          </Bar>
          <Bar dataKey="expense" radius={[4, 4, 0, 0]} maxBarSize={24}>
            {data.map((_, i) => (
              <Cell key={`ex-${i}`} fill="#ef4444" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex items-center justify-center gap-4 mt-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400">Pemasukan</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400">Pengeluaran</span>
        </div>
      </div>
    </motion.div>
  );
}
