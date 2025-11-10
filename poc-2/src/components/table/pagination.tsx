"use client";
import * as React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type TablePaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function TablePagination({ currentPage, totalPages, onPageChange }: TablePaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <Pagination>
      <PaginationContent >
        <PaginationItem className="border rounded-sm">
          <PaginationPrevious
            href="#"
            className={`flex items-center justify-center rounded ${currentPage === 1 ? "opacity-50 pointer-events-none" : "hover:bg-primary hover:text-white"  }`}
            onClick={(e) => {
              e.preventDefault();
              if (currentPage > 1) onPageChange(currentPage - 1);
            }}
          >
          </PaginationPrevious>

        </PaginationItem>

        {pages.map((page) => {
          if (page === 1 || page === totalPages || (page >= currentPage - 2 && page <= currentPage + 2)) {
            return (
              <PaginationItem key={page} className={"border rounded-sm text-gray-500"}>
                <PaginationLink
                  href="#"
                  isActive={page === currentPage}
                  onClick={(e) => {
                    e.preventDefault();
                    onPageChange(page);
                  }}
                  className={`${page === currentPage ? "bg-primary text-white border-primary hover:bg-primary hover:text-white" : "bg-blue"} rounded`}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            );
          } else if (page === currentPage - 3 || page === currentPage + 3) {
            return (
              <PaginationItem key={`ellipsis-${page}`} className="border rounded-sm">
                <PaginationEllipsis />
              </PaginationItem>
            );
          }
          return null;
        })}


        <PaginationItem className="border rounded-sm">
          <PaginationNext
            href="#"
            className={` flex items-center justify-center rounded ${currentPage === totalPages ? "opacity-50 pointer-events-none" : "hover:bg-primary hover:text-white"
              }`}
            onClick={(e) => {
              e.preventDefault();
              if (currentPage < totalPages) onPageChange(currentPage + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
