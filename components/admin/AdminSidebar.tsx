"use client";

import { AdminNavItem, AdminTab } from "@/types/admin";

type AdminSidebarProps = {
  items: AdminNavItem[];
  activeTab: AdminTab;
  onChange: (tab: AdminTab) => void;
};

export function AdminSidebar({ items, activeTab, onChange }: AdminSidebarProps) {
  return (
    <aside className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-4">
      <p className="px-3 text-xs uppercase tracking-[0.35em] text-goldsoft/70">Admin</p>
      <div className="mt-4 space-y-2">
        {items.map((item) => {
          const active = item.id === activeTab;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`w-full rounded-2xl px-4 py-4 text-left transition ${
                active ? "border border-slategold/25 bg-slategold/10" : "border border-transparent bg-white/[0.03] hover:bg-white/[0.06]"
              }`}
            >
              <p className={`text-sm font-semibold ${active ? "text-goldsoft" : "text-white"}`}>{item.label}</p>
              <p className="mt-1 text-xs text-white/52">{item.description}</p>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
