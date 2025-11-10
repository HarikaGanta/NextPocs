"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ResultPerPageSelect({
  pageSize,
  onChange,
}: {
  pageSize: number;
  onChange: (size: number) => void;
}) {
  const options = [10, 15, 25, 50,100];

  return (
    <div className="flex items-center gap-2">
      <span className="text text-gray-600">Result per page</span>
      <Select
        value={pageSize.toString()}
        onValueChange={(value) => onChange(Number(value))}
      >
        <SelectTrigger className="">
          <SelectValue placeholder="Select" />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt.toString()}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
