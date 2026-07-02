"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/AdminDataTable";
import { AdminDetailModal } from "@/components/admin/AdminDetailModal";
import { AdminNoteRecord } from "@/types/admin";

type AdminNotesTabProps = {
  notes: AdminNoteRecord[];
  onDelete: (noteId: string) => void;
};

export function AdminNotesTab({ notes, onDelete }: AdminNotesTabProps) {
  const [query, setQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState<AdminNoteRecord | null>(null);

  const visibleNotes = useMemo(
    () =>
      notes.filter((note) => {
        const q = query.toLowerCase();
        return note.experimentTitle.toLowerCase().includes(q) || note.studentName.toLowerCase().includes(q);
      }),
    [notes, query],
  );

  return (
    <>
      <AdminDataTable
        title="실험 노트 목록"
        description="샌드박스 기록과 학생 노트를 빠르게 확인합니다."
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="실험명 또는 학생명 검색"
        headers={["노트 ID", "실험명", "학생명", "작성일", "수정일", "가설 요약", "관찰 요약", "보기", "삭제"]}
        rows={visibleNotes.map((note) => [
          note.id,
          note.experimentTitle,
          note.studentName,
          new Date(note.createdAt).toLocaleDateString("ko-KR"),
          new Date(note.updatedAt).toLocaleDateString("ko-KR"),
          note.hypothesis,
          note.summary,
          <button key="view" onClick={() => setSelectedNote(note)} className="rounded-full border border-slategold/20 bg-slategold/10 px-3 py-2 text-xs font-semibold text-goldsoft">보기</button>,
          <button key="delete" onClick={() => onDelete(note.id)} className="rounded-full border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs font-semibold text-rose-200">삭제</button>,
        ])}
        mobileCards={visibleNotes.map((note) => (
          <button key={note.id} onClick={() => setSelectedNote(note)} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 text-left">
            <p className="text-lg font-semibold text-white">{note.experimentTitle}</p>
            <p className="mt-2 text-sm text-white/58">{note.studentName}</p>
          </button>
        ))}
        emptyMessage="표시할 노트가 없습니다."
      />

      <AdminDetailModal title={selectedNote?.experimentTitle ?? ""} open={Boolean(selectedNote)} onClose={() => setSelectedNote(null)}>
        {selectedNote ? (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"><p className="text-sm text-white/55">나의 가설</p><p className="mt-3 text-sm text-white/78">{selectedNote.hypothesis}</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"><p className="text-sm text-white/55">예상 결과</p><p className="mt-3 text-sm text-white/78">{selectedNote.expectedResult}</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"><p className="text-sm text-white/55">관찰한 내용</p><p className="mt-3 text-sm text-white/78">{selectedNote.observation}</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"><p className="text-sm text-white/55">결과 해석</p><p className="mt-3 text-sm text-white/78">{selectedNote.interpretation}</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"><p className="text-sm text-white/55">새롭게 알게 된 점</p><p className="mt-3 text-sm text-white/78">{selectedNote.learnedPoint}</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"><p className="text-sm text-white/55">다시 실험한다면</p><p className="mt-3 text-sm text-white/78">{selectedNote.nextTry}</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:col-span-2"><p className="text-sm text-white/55">궁금한 점</p><p className="mt-3 text-sm text-white/78">{selectedNote.question}</p></div>
          </div>
        ) : null}
      </AdminDetailModal>
    </>
  );
}
