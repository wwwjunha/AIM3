"use client";

import { useMemo, useState } from "react";
import { AdminRewardAnalytics } from "@/types/admin";
import { AdminDataTable } from "@/components/admin/AdminDataTable";
import { AdminStatCard } from "@/components/admin/AdminStatCard";

type AdminRewardsTabProps = {
  rewardAnalytics: AdminRewardAnalytics;
};

export function AdminRewardsTab({ rewardAnalytics }: AdminRewardsTabProps) {
  const [sortType, setSortType] = useState("level");

  const rows = useMemo(() => {
    return rewardAnalytics.rows.slice().sort((left, right) => {
      if (sortType === "coins") return right.coins - left.coins;
      if (sortType === "xp") return right.totalXp - left.totalXp;
      if (sortType === "badges") return right.badges.length - left.badges.length;
      return right.level - left.level;
    });
  }, [rewardAnalytics.rows, sortType]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        <AdminStatCard label="평균 레벨" value={`${rewardAnalytics.averageLevel}`} />
        <AdminStatCard label="최고 레벨" value={`Lv.${rewardAnalytics.highestLevel}`} />
        <AdminStatCard label="총 지급 XP" value={`${rewardAnalytics.totalXpIssued}`} />
        <AdminStatCard label="총 지급 코인" value={`${rewardAnalytics.totalCoinsIssued}`} />
        <AdminStatCard label="총 획득 배지" value={`${rewardAnalytics.totalBadgesAwarded}`} />
        <AdminStatCard label="가장 많이 획득한 배지" value={rewardAnalytics.mostEarnedBadge} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <AdminDataTable
          title="보상 현황"
          sortValue={sortType}
          onSortChange={setSortType}
          sortOptions={[
            { label: "레벨순", value: "level" },
            { label: "코인순", value: "coins" },
            { label: "XP순", value: "xp" },
            { label: "배지 수순", value: "badges" },
          ]}
          headers={["학생명", "레벨", "총 XP", "현재 XP", "코인", "배지", "완료 실험", "최근 보상일"]}
          rows={rows.map((row) => [
            row.studentName,
            `Lv.${row.level}`,
            `${row.totalXp}`,
            `${row.currentXp}`,
            `${row.coins}`,
            `${row.badges.length}개`,
            `${row.completedExperiments}개`,
            new Date(row.lastRewardAt).toLocaleDateString("ko-KR"),
          ])}
          mobileCards={rows.map((row) => (
            <div key={row.studentId} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-lg font-semibold text-white">{row.studentName}</p>
              <p className="mt-2 text-sm text-white/58">Lv.{row.level} · XP {row.totalXp} · Coin {row.coins}</p>
            </div>
          ))}
          emptyMessage="표시할 보상 데이터가 없습니다."
        />

        <section className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Badge Stats</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">배지 현황</h3>
          <div className="mt-5 grid gap-3">
            {rewardAnalytics.badgeStats.map((item) => (
              <div key={item.badge} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-white/78">
                {item.badge} · {item.count}명
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
