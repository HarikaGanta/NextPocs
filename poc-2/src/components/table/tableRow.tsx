"use client";

import * as React from "react";
import { TableRow as TR, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Column, Action } from "./types";

type TableRowProps<T> = {
    row: T;
    columns: Column<T>[];
    actions?: Action<T>[];
    renderSubRow?: (row: T) => React.ReactNode;
    idKey: keyof T;
};

export function TableRow<T>({
    row,
    columns,
    actions = [],
    renderSubRow,
    idKey,
}: TableRowProps<T>) {
    const [expanded, setExpanded] = React.useState(false);
    const statusColors: Record<string, { text: string; dot: string }> = {
        Active: { text: "text-green-500", dot: "bg-green-500" },
        Inactive: { text: "text-red-500", dot: "bg-red-500" },
    };


    return (
        <>
            <TR className={`${expanded == true ? "" : ""} hover:bg-muted/50 transition shadow-sm`} onClick={() => setExpanded(!expanded)}>
                <TableCell className="w-[40px]">
                    <Button variant="ghost" size="icon" >
                        {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </Button>
                </TableCell>



                {columns.map((col) => {
                    const status = statusColors[String(row[col.key])] ?? { text: "text-gray-500", dot: "bg-gray-300" };

                    return (
                        <TableCell key={String(col.key)}>
                            {col.key === "status" ? (
                                <div className={`flex items-center gap-1 font-medium ${status.text}`}>
                                    <span className={`h-2 w-2 rounded-full inline-block ${status.dot}`} />
                                    {String(row[col.key]) ?? ""}
                                </div>
                            ) : (
                                row[col.key] !== undefined ? String(row[col.key]) : ""
                            )}

                        </TableCell>
                    );
                })}



                {actions.length > 0 && (
                    <TableCell className="flex gap-2">
                        {actions.map((action) => (
                            <Button key={action.label} size="sm" variant="ghost" onClick={() => action.onClick(row)}>
                                {action.element}
                            </Button>
                        ))}
                    </TableCell>
                )}


            </TR>
            {renderSubRow && (
                <AnimatePresence >
                    {expanded && (
                        <TR>
                            <TableCell colSpan={columns.length + 1 + actions.length}>
                                <div className="p-0">
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {renderSubRow(row)}
                                    </motion.div>
                                </div>
                            </TableCell>
                        </TR>
                    )}
                </AnimatePresence>
            )}

        </>
    );
}
