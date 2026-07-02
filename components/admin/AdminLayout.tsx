"use client";

import { ReactNode } from "react";
import { AdminNavItem, AdminTab } from "@/types/admin";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

type AdminLayoutProps = {
  activeTab: AdminTab;
  navItems: AdminNavItem[];
  onTabChange: (tab: AdminTab) => void;
  children: ReactNode;
};

const tabTitles: Record<AdminTab, { title: string; subtitle: string }> = {
  dashboard: { title: "운영자 대시보드", subtitle: "학생 참여도, 콘텐츠 사용 현황, 보상 흐름을 한 화면에서 확인합니다." },
  students: { title: "학생 관리", subtitle: "학생별 학습 진행도와 최근 활동을 관리합니다." },
  experiments: { title: "실험 관리", subtitle: "등록된 실험 콘텐츠의 사용량과 상태를 확인합니다." },
  reports: { title: "리포트", subtitle: "저장된 실험 리포트를 검토하고 정리합니다." },
  notes: { title: "실험 노트", subtitle: "학생들의 관찰 기록과 가설 메모를 확인합니다." },
  rewards: { title: "보상/레벨", subtitle: "레벨, XP, 코인, 배지 현황을 추적합니다." },
  shop: { title: "상점 관리", subtitle: "아이템 판매 상태와 사용 현황을 점검합니다." },
  settings: { title: "설정", subtitle: "MVP 운영 기본값과 관리자 표시 설정을 관리합니다." },
};

export function AdminLayout({ activeTab, navItems, onTabChange, children }: AdminLayoutProps) {
  const header = tabTitles[activeTab];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4 lg:hidden">
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-white/46">탭 선택</span>
          <select
            value={activeTab}
            onChange={(event) => onTabChange(event.target.value as AdminTab)}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
          >
            {navItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <AdminSidebar items={navItems} activeTab={activeTab} onChange={onTabChange} />
        </div>
        <div className="space-y-6">
          <AdminTopbar title={header.title} subtitle={header.subtitle} />
          {children}
        </div>
      </div>
    </div>
  );
}
