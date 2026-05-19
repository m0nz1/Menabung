export interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  description: string;
  category: string;
  date: string;
  savingsId?: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  thumbnail: string;
  deadline: string;
  category: string;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  photo: string;
  currency: string;
}

export interface AppData {
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  profile: UserProfile;
}

export type Theme = "light" | "dark";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}
