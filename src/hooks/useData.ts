"use client";

import { useState, useEffect, useCallback } from "react";
import { AppData, Transaction, SavingsGoal, UserProfile } from "@/types";
import { getStorageData, setStorageData } from "@/lib/storage";
import { dummyData } from "@/lib/dummyData";

export function useData() {
  const [data, setData] = useState<AppData>(dummyData);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = getStorageData();
    if (stored) {
      setData(stored);
    } else {
      setStorageData(dummyData);
    }
    setIsLoaded(true);
  }, []);

  const saveData = useCallback((newData: AppData) => {
    setData(newData);
    setStorageData(newData);
  }, []);

  const addTransaction = useCallback((transaction: Omit<Transaction, "id">) => {
    setData((prev) => {
      const newData: AppData = {
        ...prev,
        transactions: [
          { ...transaction, id: Math.random().toString(36).substring(2, 15) + Date.now().toString(36) },
          ...prev.transactions,
        ],
      };
      setStorageData(newData);
      return newData;
    });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setData((prev) => {
      const newData: AppData = {
        ...prev,
        transactions: prev.transactions.filter((t) => t.id !== id),
      };
      setStorageData(newData);
      return newData;
    });
  }, []);

  const addSavingsGoal = useCallback((goal: Omit<SavingsGoal, "id" | "createdAt">) => {
    setData((prev) => {
      const newData: AppData = {
        ...prev,
        savingsGoals: [
          {
            ...goal,
            id: Math.random().toString(36).substring(2, 15) + Date.now().toString(36),
            createdAt: new Date().toISOString().split("T")[0],
          },
          ...prev.savingsGoals,
        ],
      };
      setStorageData(newData);
      return newData;
    });
  }, []);

  const updateSavingsGoal = useCallback((id: string, updates: Partial<SavingsGoal>) => {
    setData((prev) => {
      const newData: AppData = {
        ...prev,
        savingsGoals: prev.savingsGoals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
      };
      setStorageData(newData);
      return newData;
    });
  }, []);

  const deleteSavingsGoal = useCallback((id: string) => {
    setData((prev) => {
      const newData: AppData = {
        ...prev,
        savingsGoals: prev.savingsGoals.filter((g) => g.id !== id),
        transactions: prev.transactions.filter((t) => t.savingsId !== id),
      };
      setStorageData(newData);
      return newData;
    });
  }, []);

  const updateProfile = useCallback((profile: UserProfile) => {
    setData((prev) => {
      const newData: AppData = { ...prev, profile };
      setStorageData(newData);
      return newData;
    });
  }, []);

  const importData = useCallback((newData: AppData) => {
    setData(newData);
    setStorageData(newData);
  }, []);

  const totalIncome = data.transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = data.transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSavings = data.savingsGoals.reduce((sum, g) => sum + g.currentAmount, 0);

  return {
    data,
    isLoaded,
    totalIncome,
    totalExpense,
    totalSavings,
    saveData,
    addTransaction,
    deleteTransaction,
    addSavingsGoal,
    updateSavingsGoal,
    deleteSavingsGoal,
    updateProfile,
    importData,
  };
}
