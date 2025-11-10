"use client";

import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown, ChevronUp } from "lucide-react";

export type FilterOption = { label: string; value: string };

export type FilterCategoryProps = {
    title: string;
    options: FilterOption[];
    selectedValues: string[];
    onChange: (selected: string[]) => void;
    defaultOpen?: boolean;
};

export const FilterCategory: React.FC<FilterCategoryProps> = ({
    title,
    options,
    selectedValues,
    onChange,
    defaultOpen = false,
}) => {
    const [open, setOpen] = React.useState(defaultOpen);

    const toggleOption = (value: string) => {
        const newSelected = selectedValues.includes(value)
            ? selectedValues.filter((v) => v !== value)
            : [...selectedValues, value];
        onChange(newSelected);
    };

    return (
        <div>
            <button
                type="button"
                className="flex justify-between items-center w-full text-left text-gray-600"
                onClick={() => setOpen(!open)}
            >
                {title} {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {open && (
                <div className="flex flex-col gap-1 p-2">
                    {options.map((opt) => (
                        <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                            <Checkbox
                                checked={selectedValues.includes(opt.value)}
                                onCheckedChange={() => toggleOption(opt.value)}
                            />
                            <span  className="text-sm text-gray-600">{opt.label}</span>
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
};
