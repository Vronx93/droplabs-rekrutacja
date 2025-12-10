import { ProductSortOptions } from "@/pages/products";
import { Select, SelectItem } from "@heroui/react";

interface SortSelectProps {
  options: ProductSortOptions;
  selectedKey: string;
  onKeyChange: (key: string) => void;
}

export default function SortSelect({
  options,
  selectedKey,
  onKeyChange,
}: SortSelectProps) {
  return (
    <Select
      label="Sort by"
      selectedKeys={selectedKey ? [selectedKey] : []}
      onSelectionChange={(selected) => {
        const key = Array.from(selected)[0] as string;
        onKeyChange(key);
      }}
      className="w-full max-w-xs"
      size="sm"
    >
      {options.map((option) => (
        <SelectItem key={option.key}>{option.name}</SelectItem>
      ))}
    </Select>
  );
}
