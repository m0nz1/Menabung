import { AppData } from "@/types";

export function exportToJSON(data: AppData): string {
  return JSON.stringify(data, null, 2);
}

export function downloadJSON(data: AppData, filename = "celengan-backup"): void {
  const jsonStr = exportToJSON(data);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}-${new Date().toISOString().split("T")[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function validateImportData(data: unknown): data is AppData {
  if (typeof data !== "object" || data === null) return false;
  const d = data as Record<string, unknown>;

  if (!Array.isArray(d.transactions)) return false;
  if (!Array.isArray(d.savingsGoals)) return false;
  if (typeof d.profile !== "object" || d.profile === null) return false;

  return true;
}

export async function importFromFile(file: File): Promise<AppData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const data = JSON.parse(text);
        if (validateImportData(data)) {
          resolve(data as AppData);
        } else {
          reject(new Error("Format file tidak valid"));
        }
      } catch {
        reject(new Error("Gagal membaca file"));
      }
    };
    reader.onerror = () => reject(new Error("Gagal membaca file"));
    reader.readAsText(file);
  });
}
