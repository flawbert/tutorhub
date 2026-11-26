function parseSafeDate(date: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [year, month, day] = date.split("-").map(Number);
    return new Date(year, month - 1, day);
  }
  return new Date(date);
}

export function formatDate(date: string): string {
  if (!date) return "-";
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(date)) return date;
  const parsed = parseSafeDate(date);
  if (isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function formatDueDate(date: string): string {
  if (!date) return "-";
  const parsed = parseSafeDate(date);
  if (isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
