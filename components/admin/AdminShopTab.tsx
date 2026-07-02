"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/AdminDataTable";
import { AdminDetailModal } from "@/components/admin/AdminDetailModal";
import { AdminShopAnalytics, AdminShopItemStatus, AdminShopRow } from "@/types/admin";

type AdminShopTabProps = {
  shopAnalytics: AdminShopAnalytics;
};

export function AdminShopTab({ shopAnalytics }: AdminShopTabProps) {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [rarityFilter, setRarityFilter] = useState("all");
  const [sortType, setSortType] = useState("price");
  const [selectedItem, setSelectedItem] = useState<AdminShopRow | null>(null);
  const [statusMap, setStatusMap] = useState<Record<string, AdminShopItemStatus>>(
    Object.fromEntries(shopAnalytics.rows.map((row) => [row.id, row.status])),
  );

  const visibleItems = useMemo(() => {
    const filtered = shopAnalytics.rows.filter((item) => {
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
      const matchesRarity = rarityFilter === "all" || item.rarity === rarityFilter;
      return matchesCategory && matchesRarity;
    });

    return filtered.sort((left, right) => (sortType === "price" ? right.price - left.price : left.name.localeCompare(right.name)));
  }, [categoryFilter, rarityFilter, shopAnalytics.rows, sortType]);

  return (
    <>
      <AdminDataTable
        title="상점 아이템 목록"
        description="실제 저장까지는 아니지만 상태 UI는 즉시 반영됩니다."
        filters={[
          {
            key: "category",
            label: "카테고리",
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: [{ label: "전체", value: "all" }, ...Array.from(new Set(shopAnalytics.rows.map((item) => item.category))).map((category) => ({ label: category, value: category }))],
          },
          {
            key: "rarity",
            label: "희귀도",
            value: rarityFilter,
            onChange: setRarityFilter,
            options: [
              { label: "전체", value: "all" },
              { label: "기본", value: "basic" },
              { label: "프리미엄", value: "premium" },
              { label: "레전더리", value: "legendary" },
            ],
          },
        ]}
        sortValue={sortType}
        onSortChange={setSortType}
        sortOptions={[
          { label: "가격순", value: "price" },
          { label: "이름순", value: "name" },
        ]}
        headers={["아이템명", "카테고리", "희귀도", "가격", "기본 지급", "구매 수", "착용 수", "상태", "상세"]}
        rows={visibleItems.map((item) => [
          item.name,
          item.category,
          item.rarity,
          `${item.price}`,
          item.isDefault ? "기본 지급" : "-",
          `${item.purchaseCount}`,
          `${item.equippedCount}`,
          <select
            key="status"
            value={statusMap[item.id]}
            onChange={(event) => setStatusMap((prev) => ({ ...prev, [item.id]: event.target.value as AdminShopItemStatus }))}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white"
          >
            <option value="selling">판매 중</option>
            <option value="hidden">숨김</option>
            <option value="coming-soon">준비 중</option>
          </select>,
          <button key="detail" onClick={() => setSelectedItem(item)} className="rounded-full border border-slategold/20 bg-slategold/10 px-3 py-2 text-xs font-semibold text-goldsoft">보기</button>,
        ])}
        mobileCards={visibleItems.map((item) => (
          <button key={item.id} onClick={() => setSelectedItem(item)} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 text-left">
            <p className="text-lg font-semibold text-white">{item.name}</p>
            <p className="mt-2 text-sm text-white/58">{item.category} · {item.price} Coin</p>
          </button>
        ))}
        emptyMessage="표시할 상점 아이템이 없습니다."
      />

      <AdminDetailModal title={selectedItem?.name ?? ""} open={Boolean(selectedItem)} onClose={() => setSelectedItem(null)}>
        {selectedItem ? (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/76">카테고리: {selectedItem.category}</div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/76">희귀도: {selectedItem.rarity}</div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/76">현재 상태: {statusMap[selectedItem.id]}</div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/76">{selectedItem.description}</div>
          </div>
        ) : null}
      </AdminDetailModal>
    </>
  );
}
