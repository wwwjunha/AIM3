"use client";

import { ReactNode } from "react";
import { AdminTableFilter, AdminTableSortOption } from "@/types/admin";

type AdminDataTableProps = {
  title: string;
  description?: string;
  searchValue?: string;
  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
  filters?: AdminTableFilter[];
  sortValue?: string;
  sortOptions?: AdminTableSortOption[];
  onSortChange?: (value: string) => void;
  headers: string[];
  rows: ReactNode[][];
  mobileCards: ReactNode[];
  emptyMessage: string;
};

export function AdminDataTable({
  title,
  description,
  searchValue,
  searchPlaceholder,
  onSearchChange,
  filters = [],
  sortValue,
  sortOptions = [],
  onSortChange,
  headers,
  rows,
  mobileCards,
  emptyMessage,
}: AdminDataTableProps) {
  const isEmpty = rows.length === 0;

  return (
    <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Table</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{title}</h3>
          {description ? <p className="mt-2 text-sm text-white/66">{description}</p> : null}
        </div>
        <div className="flex flex-col gap-3 lg:min-w-[420px]">
          {onSearchChange ? (
            <input
              value={searchValue ?? ""}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={searchPlaceholder ?? "검색"}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35"
            />
          ) : null}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filters.map((filter) => (
              <label key={filter.key} className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-white/45">{filter.label}</span>
                <select
                  value={filter.value}
                  onChange={(event) => filter.onChange(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white"
                >
                  {filter.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            {onSortChange ? (
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-white/45">정렬</span>
                <select
                  value={sortValue}
                  onChange={(event) => onSortChange(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </div>
        </div>
      </div>

      {isEmpty ? (
        <div className="mt-5 rounded-3xl border border-dashed border-white/12 bg-black/20 px-6 py-12 text-center text-white/60">{emptyMessage}</div>
      ) : (
        <>
          <div className="mt-5 hidden overflow-x-auto lg:block">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr>
                  {headers.map((header) => (
                    <th key={header} className="px-4 text-left text-xs uppercase tracking-[0.24em] text-white/46">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index} className="rounded-3xl bg-white/[0.03] transition hover:bg-white/[0.06]">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-4 text-sm text-white/82 first:rounded-l-3xl last:rounded-r-3xl">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 grid gap-4 lg:hidden">{mobileCards}</div>
        </>
      )}
    </section>
  );
}
