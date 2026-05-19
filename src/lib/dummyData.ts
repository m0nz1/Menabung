import { AppData } from "@/types";
import { generateId } from "./utils";

const PLACEHOLDER_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%233b82f6' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='white'%3ETabungan%3C/text%3E%3C/svg%3E";

export const dummyData: AppData = {
  profile: {
    name: "Ahmad Rizky",
    photo: "https://ui-avatars.com/api/?name=Ahmad+Rizky&background=3b82f6&color=fff",
    currency: "IDR",
  },
  savingsGoals: [
    {
      id: generateId(),
      name: "iPhone 15 Pro",
      targetAmount: 18000000,
      currentAmount: 12500000,
      thumbnail: PLACEHOLDER_IMG,
      deadline: "2024-12-31",
      category: "Elektronik",
      createdAt: "2024-01-15",
    },
    {
      id: generateId(),
      name: "Motor Yamaha NMAX",
      targetAmount: 35000000,
      currentAmount: 15000000,
      thumbnail: PLACEHOLDER_IMG,
      deadline: "2025-06-30",
      category: "Kendaraan",
      createdAt: "2024-02-20",
    },
    {
      id: generateId(),
      name: "Liburan ke Bali",
      targetAmount: 5000000,
      currentAmount: 3200000,
      thumbnail: PLACEHOLDER_IMG,
      deadline: "2024-08-15",
      category: "Travel",
      createdAt: "2024-03-10",
    },
    {
      id: generateId(),
      name: "MacBook Air M3",
      targetAmount: 22000000,
      currentAmount: 8000000,
      thumbnail: PLACEHOLDER_IMG,
      deadline: "2025-03-30",
      category: "Elektronik",
      createdAt: "2024-04-05",
    },
  ],
  transactions: [
    {
      id: generateId(),
      type: "income",
      amount: 5000000,
      description: "Gaji Bulan Mei",
      category: "Gaji",
      date: "2024-05-01",
    },
    {
      id: generateId(),
      type: "expense",
      amount: 1500000,
      description: "Bayar Kos",
      category: "Hunian",
      date: "2024-05-02",
    },
    {
      id: generateId(),
      type: "income",
      amount: 2000000,
      description: "Tabungan iPhone",
      category: "Tabungan",
      date: "2024-05-05",
      savingsId: "dummy",
    },
    {
      id: generateId(),
      type: "expense",
      amount: 350000,
      description: "Makan Siang",
      category: "Makanan",
      date: "2024-05-06",
    },
    {
      id: generateId(),
      type: "income",
      amount: 1500000,
      description: "Freelance Design",
      category: "Freelance",
      date: "2024-05-10",
    },
    {
      id: generateId(),
      type: "expense",
      amount: 500000,
      description: "Bensin Motor",
      category: "Transportasi",
      date: "2024-05-12",
    },
    {
      id: generateId(),
      type: "income",
      amount: 1000000,
      description: "Tabungan Motor",
      category: "Tabungan",
      date: "2024-05-15",
      savingsId: "dummy",
    },
    {
      id: generateId(),
      type: "expense",
      amount: 200000,
      description: "Pulsa & Internet",
      category: "Telekomunikasi",
      date: "2024-05-18",
    },
  ],
};

// Update savingsId references to actual IDs
dummyData.transactions[2].savingsId = dummyData.savingsGoals[0].id;
dummyData.transactions[6].savingsId = dummyData.savingsGoals[1].id;
