'use client';

import React from 'react';

export const PAGE_SIZE_OPTIONS = [20, 25, 50, 100] as const;

interface PaginationBarProps {
  totalItems: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: readonly number[];
  itemLabel?: string;
}

function buildPageNumbers(currentPage: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) pages.push('ellipsis');
  for (let p = left; p <= right; p++) {
    pages.push(p);
  }
  if (right < totalPages - 1) pages.push('ellipsis');
  pages.push(totalPages);

  return pages;
}

export function PaginationBar({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  itemLabel = 'leads',
}: PaginationBarProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startItem = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endItem = Math.min(totalItems, safePage * pageSize);
  const pages = buildPageNumbers(safePage, totalPages);

  return (
    <div className="px-4 sm:px-5 py-3 border-t border-[#dce1e7] bg-[#fafbfc] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3 text-xs text-[#4b5563]">
        <span className="tabular-nums">
          {totalItems === 0 ? (
            `Showing 0 ${itemLabel}`
          ) : (
            <>
              Showing <span className="font-semibold text-[#111827]">{startItem}</span>–
              <span className="font-semibold text-[#111827]">{endItem}</span> of{' '}
              <span className="font-semibold text-[#111827]">{totalItems}</span> {itemLabel}
            </>
          )}
        </span>

        <label className="inline-flex items-center gap-1.5 text-xs text-[#4b5563]">
          <span>Per page:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            aria-label="Leads per page"
            className="px-2 py-1 text-xs bg-white border border-[#c7cfd9] rounded-[3px] text-[#111827] focus:outline-none focus:border-[#08306e] cursor-pointer"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      {totalItems > 0 && (
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            className="px-2.5 py-1 text-xs font-medium rounded-[3px] border border-[#c7cfd9] bg-white text-[#374151] hover:bg-[#f1f4f7] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            Previous
          </button>

          {pages.map((entry, idx) =>
            entry === 'ellipsis' ? (
              <span
                key={`ellipsis-${idx}`}
                className="px-1.5 text-xs text-[#6b7280] select-none"
              >
                …
              </span>
            ) : (
              <button
                key={entry}
                type="button"
                onClick={() => onPageChange(entry)}
                aria-current={entry === safePage ? 'page' : undefined}
                className={`min-w-[28px] px-2 py-1 text-xs font-medium rounded-[3px] border tabular-nums cursor-pointer transition-colors ${
                  entry === safePage
                    ? 'bg-[#08306e] text-white border-[#08306e]'
                    : 'bg-white text-[#374151] border-[#c7cfd9] hover:bg-[#f1f4f7]'
                }`}
              >
                {entry}
              </button>
            )
          )}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            className="px-2.5 py-1 text-xs font-medium rounded-[3px] border border-[#c7cfd9] bg-white text-[#374151] hover:bg-[#f1f4f7] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
