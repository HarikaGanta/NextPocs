"use client";

import React, { useState } from "react";
import useSWR from "swr";
import { Table } from "./table";
import { TablePagination } from "./pagination";
import { ResultPerPageSelect } from "./resultPerPage";
import { FilterDialog } from "./filter/filterDialog";
import { Action, Column } from "./types";
import { DiamondPlus, Search, SquareArrowOutUpRight } from "lucide-react";
import { Product } from "@/lib/types";
import { ProductResponse } from "@/lib/types";
import { Input } from "../ui/input";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type TableClientProps = {
  initialData: Product[];
  totalRecords: number;
  initialPage: number;
  initialPageSize: number;
  initialFilters?: Record<string, string[]>;
}

export function TableClient({
  initialData,
  totalRecords,
  initialPage,
  initialPageSize,
  initialFilters,
}: TableClientProps) {

  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState(
    initialFilters || { Type: [], Category: [], Status: [] }
  );

  const columns: Column<Product>[] = [
    { key: "id", label: "Product ID" },
    { key: "name", label: "Product Name" },
    { key: "type", label: "Product Type" },
    { key: "category", label: "Category" },
    { key: "qty_in_stock", label: "Qty In Stock" },
    { key: "status", label: "Status" },
  ];

  const actions: Action<Product>[] = [
    {
      label: "Edit",
      element: <DiamondPlus />,
      onClick: (row) => alert(`Edit ${row.name}`),
    },
    {
      label: "Delete",
      element: <SquareArrowOutUpRight />,
      onClick: (row) => alert(`Delete ${row.name}`),
    },
  ];

  const renderSubRow = (row: Product) => (
    <div className="flex w-4/5 mx-14 gap-3 bg-blue-100 p-2 rounded">
      {columns.map((col) => (
        <div
          key={String(col.key)}
          className="flex-1 flex flex-start rounded"
        >
          {row[col.key]}
        </div>
      ))}
    </div>
  );

  const { data: response } = useSWR<ProductResponse>(
    () => {
      const params = new URLSearchParams({
        _page: page.toString(),
        _per_page: pageSize.toString(),
      });
      Object.keys(filters).forEach((key) =>
        filters[key].forEach((v) => params.append(key.toLowerCase(), v))
      );
      if (searchTerm.trim() !== "") {
        params.append("type_starts_with", searchTerm.trim());
      }
      return `http://localhost:3001/products?${params.toString()}`;
    },
    fetcher,
    {
      fallbackData: {
        first: 1,
        prev: null,
        next: null,
        last: 1,
        pages: 1,
        items: totalRecords,
        data: initialData,
      },
      revalidateOnFocus: false,
    }
  );

  const data = response?.data ?? [];
  const totalPages = response?.pages ?? 1;
  const totalItems = response?.items ?? totalRecords;


  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setPage(1);
  };

  return (
    <div className="flex flex-col h-[100vh] p-4">
      <div className="flex justify-between mb-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Filter by product name, product category"
            className="pl-9"
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <FilterDialog
          categories={[
            {
              title: "Product Type",
              options: [
                { label: "Food", value: "Food" },
                { label: "Clothing", value: "Clothing" },
                { label: "Toys", value: "Toys" },
              ],
            },
            {
              title: "Category",
              options: [
                { label: "A", value: "A" },
                { label: "B", value: "B" },
                { label: "C", value: "C" },
              ],
            },
            {
              title: "Status",
              options: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
              ],
            },
          ]}
          selectedFilters={filters}
          onApply={(newFilters) => {
            setFilters(newFilters);
            setPage(1);
          }}
          onReset={() => setFilters({ Type: [], Category: [], Status: [] })}
        />
      </div>
      
      <Table columns={columns} data={data} actions={actions} renderSubRow={renderSubRow} />

      <div className="sticky bottom-0 pt-2 flex justify-between items-center border-t-3">
        <div className="flex flex-row items-center gap-3">
          <ResultPerPageSelect
            pageSize={pageSize}
            onChange={handlePageSizeChange}
          />
          <div className="text-gray-600">
            {(page - 1) * pageSize + 1} -{" "}
            {Math.min(page * pageSize, totalItems)} of {totalItems} Records
          </div>
        </div>
        <div className="flex items-center gap-4">
          <TablePagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
}
