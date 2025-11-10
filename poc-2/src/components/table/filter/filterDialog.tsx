"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FilterCategory, FilterOption } from "./filterCategory";
import { Input } from "@/components/ui/input";
import { ListFilter } from "lucide-react";

export type FilterDialogCategory = {
  title: string;
  options: FilterOption[];
};

export type FilterDialogProps = {
  categories: FilterDialogCategory[];
  selectedFilters: Record<string, string[]>;
  onApply: (filters: Record<string, string[]>) => void;
  onReset?: () => void;
};

export const FilterDialog: React.FC<FilterDialogProps> = ({
  categories,
  selectedFilters,
  onApply,
  onReset,
}) => {
  const [tempSelected, setTempSelected] = React.useState(selectedFilters);

  const handleCategoryChange = (title: string, values: string[]) => {
    setTempSelected((prev) => ({ ...prev, [title]: values }));
  };

  const handleApply = () => onApply(tempSelected);

  const handleReset = () => {
    const cleared = categories.reduce(
      (acc, cat) => ({ ...acc, [cat.title]: [] }),
      {} as Record<string, string[]>
    );
    setTempSelected(cleared);
    onReset?.();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex w-auto gap-4 text-gray-500">
            <ListFilter  />
            <span>Filters</span>
        </Button>

      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogTitle></DialogTitle>
        <div className="relative w-full max-w-sm">
          <ListFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Filter by keyword"
            className="pl-9"
          />
        </div>

        <div className="flex flex-col gap-2 mt-4">
          {categories.map((cat) => (
            <FilterCategory
              key={cat.title}
              title={cat.title}
              options={cat.options}
              selectedValues={tempSelected[cat.title] || []}
              onChange={(values) => handleCategoryChange(cat.title, values)}
            />
          ))}
        </div>

        <DialogFooter className="flex justify-between border-t-2 p-2">
          <Button onClick={handleReset} className="text-primary bg-white hover:text-primary hover:bg-white">
            Reset
          </Button>
          <Button onClick={handleApply} >Apply</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
