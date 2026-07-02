"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { AdminDashboardTab } from "@/components/admin/AdminDashboardTab";
import { AdminExperimentsTab } from "@/components/admin/AdminExperimentsTab";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminNotesTab } from "@/components/admin/AdminNotesTab";
import { AdminReportsTab } from "@/components/admin/AdminReportsTab";
import { AdminRewardsTab } from "@/components/admin/AdminRewardsTab";
import { AdminSettingsTab } from "@/components/admin/AdminSettingsTab";
import { AdminShopTab } from "@/components/admin/AdminShopTab";
import { AdminStudentsTab } from "@/components/admin/AdminStudentsTab";
import { deleteStoredReport } from "@/lib/report-storage";
import {
  deleteStoredSandboxNote,
  getAdminKpiSummary,
  getAdminSettings,
  getExperimentAnalytics,
  getNoteAnalytics,
  getReportAnalytics,
  getRewardAnalytics,
  getShopAnalytics,
  getStudentAnalytics,
} from "@/lib/admin-analytics";
import { saveStoredAdminSettings } from "@/lib/admin-storage";
import {
  AdminExperimentAnalytics,
  AdminKpiSummary,
  AdminNavItem,
  AdminNoteRecord,
  AdminReportRecord,
  AdminRewardAnalytics,
  AdminSettings,
  AdminShopAnalytics,
  AdminStudent,
  AdminTab,
} from "@/types/admin";

const navItems: AdminNavItem[] = [
  { id: "dashboard", label: "대시보드", description: "서비스 현황" },
  { id: "students", label: "학생 관리", description: "학습 진행도" },
  { id: "experiments", label: "실험 관리", description: "콘텐츠 목록" },
  { id: "reports", label: "리포트", description: "저장 리포트" },
  { id: "notes", label: "실험 노트", description: "노트 기록" },
  { id: "rewards", label: "보상/레벨", description: "XP · 코인 · 배지" },
  { id: "shop", label: "상점 관리", description: "아이템 현황" },
  { id: "settings", label: "설정", description: "운영 기본값" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [summary, setSummary] = useState<AdminKpiSummary | null>(null);
  const [students, setStudents] = useState<AdminStudent[]>([]);
  const [experiments, setExperiments] = useState<AdminExperimentAnalytics[]>([]);
  const [reports, setReports] = useState<AdminReportRecord[]>([]);
  const [notes, setNotes] = useState<AdminNoteRecord[]>([]);
  const [rewardAnalytics, setRewardAnalytics] = useState<AdminRewardAnalytics | null>(null);
  const [shopAnalytics, setShopAnalytics] = useState<AdminShopAnalytics | null>(null);
  const [settings, setSettings] = useState<AdminSettings | null>(null);

  // MVP mock. Replace with Clerk, Supabase Auth, or NextAuth in production.
  const isAdmin = true;

  const refresh = () => {
    setStudents(getStudentAnalytics());
    setExperiments(getExperimentAnalytics());
    setReports(getReportAnalytics());
    setNotes(getNoteAnalytics());
    setRewardAnalytics(getRewardAnalytics());
    setShopAnalytics(getShopAnalytics());
    setSummary(getAdminKpiSummary());
    setSettings(getAdminSettings());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleDeleteReport = (reportId: string) => {
    deleteStoredReport(reportId);
    refresh();
  };

  const handleDeleteNote = (noteId: string) => {
    deleteStoredSandboxNote(noteId);
    refresh();
  };

  const handleSaveSettings = (nextSettings: AdminSettings) => {
    saveStoredAdminSettings(nextSettings);
    setSettings(nextSettings);
  };

  if (!isAdmin) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center text-white">관리자 권한이 필요합니다.</div>
      </main>
    );
  }

  if (!summary || !rewardAnalytics || !shopAnalytics || !settings) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-white/72">관리자 데이터를 불러오는 중입니다.</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Header />
      <AdminLayout activeTab={activeTab} navItems={navItems} onTabChange={setActiveTab}>
        {activeTab === "dashboard" ? <AdminDashboardTab summary={summary} students={students} experiments={experiments} reports={reports} notes={notes} /> : null}
        {activeTab === "students" ? <AdminStudentsTab students={students} /> : null}
        {activeTab === "experiments" ? <AdminExperimentsTab experiments={experiments} /> : null}
        {activeTab === "reports" ? <AdminReportsTab reports={reports} onDelete={handleDeleteReport} /> : null}
        {activeTab === "notes" ? <AdminNotesTab notes={notes} onDelete={handleDeleteNote} /> : null}
        {activeTab === "rewards" ? <AdminRewardsTab rewardAnalytics={rewardAnalytics} /> : null}
        {activeTab === "shop" ? <AdminShopTab shopAnalytics={shopAnalytics} /> : null}
        {activeTab === "settings" ? <AdminSettingsTab settings={settings} onSave={handleSaveSettings} /> : null}
      </AdminLayout>
    </main>
  );
}
