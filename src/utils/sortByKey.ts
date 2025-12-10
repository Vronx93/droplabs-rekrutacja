import { SortOrder } from "@/types/interfaces";

export function sortByKey<T>(
  items: T[],
  key: keyof T,
  order: SortOrder = "ascending"
): T[] {
  return [...items].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];

    // num
    if (typeof aVal === "number" && typeof bVal === "number") {
      return order === "ascending" ? aVal - bVal : bVal - aVal;
    }

    // string
    const aStr = String(aVal ?? "");
    const bStr = String(bVal ?? "");

    return order === "ascending"
      ? aStr.localeCompare(bStr)
      : bStr.localeCompare(aStr);
  });
}
