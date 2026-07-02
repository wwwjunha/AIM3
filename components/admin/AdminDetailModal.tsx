"use client";

import { ReactNode } from "react";

type AdminDetailModalProps = {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function AdminDetailModal({ title, open, onClose, children }: AdminDetailModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-slategold/20 bg-[#111111] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-goldsoft/70">Detail</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{title}</h3>
          </div>
          <button onClick={onClose} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80">
            닫기
          </button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
