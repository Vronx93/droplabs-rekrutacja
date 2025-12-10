import { useMemo } from "react";
import { SortOrder } from "@/types/interfaces";
import { sortByKey } from "@/utils/sortByKey";

export default function useSort<T extends {}>(
  items?: T[],
  sortKey?: keyof T,
  sortOrder: SortOrder = "ascending"
): T[] {
  const sortedItems = useMemo(() => {
    if (!items || items.length === 0) return [];
    if (!sortKey || sortKey === "default")
      return sortOrder === "ascending" ? items : [...items].reverse();

    return sortByKey([...items], sortKey, sortOrder);
  }, [items, sortKey, sortOrder]);

  return sortedItems;
}
