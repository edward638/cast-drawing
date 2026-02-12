"use client";

import { createClient } from "@/lib/supabase/client";
import type { Student, Cast, ScheduleEntry, DayOfWeek, RoomPosition } from "@/lib/supabase/types";
import { ROOM_POSITIONS, POSITION_LABELS } from "@/lib/supabase/types";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function getCurrentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonth(month: string): string {
  const [year, m] = month.split("-");
  const date = new Date(parseInt(year), parseInt(m) - 1);
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function addMonths(month: string, delta: number): string {
  const [year, m] = month.split("-");
  const date = new Date(parseInt(year), parseInt(m) - 1 + delta);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function ScheduleEditor() {
  const supabase = createClient();
  const searchParams = useSearchParams();
  const router = useRouter();
  const month = searchParams.get("month") || getCurrentMonth();

  const [students, setStudents] = useState<Student[]>([]);
  const [casts, setCasts] = useState<Cast[]>([]);
  const [entries, setEntries] = useState<ScheduleEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState<DayOfWeek>("monday");

  // Add entry form state
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedCast, setSelectedCast] = useState("");
  const [selectedPosition, setSelectedPosition] = useState<RoomPosition>("N1");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month]);

  async function loadData() {
    setLoading(true);
    const [{ data: studentsData }, { data: castsData }, { data: entriesData }] = await Promise.all([
      supabase.from("students").select("*").eq("active", true).order("name"),
      supabase.from("casts").select("*").order("name"),
      supabase.from("schedule_entries").select("*, student:students(*), cast:casts(*)").eq("month", month).order("position"),
    ]);
    setStudents((studentsData || []) as Student[]);
    setCasts((castsData || []) as Cast[]);
    setEntries((entriesData || []) as ScheduleEntry[]);
    setLoading(false);
  }

  function navigateMonth(delta: number) {
    const newMonth = addMonths(month, delta);
    const params = new URLSearchParams(searchParams.toString());
    params.set("month", newMonth);
    router.push(`?${params.toString()}`);
  }

  async function addEntry(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedStudent) return;

    await supabase.from("schedule_entries").insert({
      student_id: selectedStudent,
      cast_id: selectedCast || null,
      day: activeDay,
      month,
      position: selectedPosition,
      notes: notes.trim() || null,
    });
    setSelectedStudent("");
    setSelectedCast("");
    setNotes("");
    loadData();
  }

  async function deleteEntry(id: string) {
    await supabase.from("schedule_entries").delete().eq("id", id);
    loadData();
  }

  async function copyFromPrevious() {
    const prevMonth = addMonths(month, -1);
    const { data: prevEntries } = await supabase
      .from("schedule_entries")
      .select("student_id, cast_id, day, position, notes")
      .eq("month", prevMonth);

    if (!prevEntries || prevEntries.length === 0) {
      alert("No entries found in the previous month to copy.");
      return;
    }

    const newEntries = prevEntries.map((e) => ({
      ...e,
      month,
    }));

    const { error } = await supabase.from("schedule_entries").insert(newEntries);
    if (error) {
      alert(`Error: ${error.message}`);
    }
    loadData();
  }

  const dayEntries = entries.filter((e) => e.day === activeDay);

  return (
    <div>
      {/* Month nav */}
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigateMonth(-1)}
            className="rounded border border-[#e8e0d4] px-3 py-1.5 text-sm text-[#6B6560] hover:bg-white"
          >
            Previous
          </button>
          <span className="min-w-[180px] text-center font-serif text-lg font-semibold text-[#2C2824]">
            {formatMonth(month)}
          </span>
          <button
            onClick={() => navigateMonth(1)}
            className="rounded border border-[#e8e0d4] px-3 py-1.5 text-sm text-[#6B6560] hover:bg-white"
          >
            Next
          </button>
        </div>
        {entries.length === 0 && (
          <button
            onClick={copyFromPrevious}
            className="rounded border border-[#8B6914] px-4 py-2 text-sm font-medium text-[#8B6914] hover:bg-[#8B6914] hover:text-white"
          >
            Copy from {formatMonth(addMonths(month, -1))}
          </button>
        )}
      </div>

      {/* Day tabs */}
      <div className="mt-6 flex gap-2">
        {(["monday", "tuesday"] as DayOfWeek[]).map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`rounded-md px-4 py-2 text-sm font-medium capitalize ${
              activeDay === day
                ? "bg-[#2C2824] text-white"
                : "border border-[#e8e0d4] text-[#6B6560] hover:bg-white"
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-[#6B6560]">Loading...</p>
      ) : (
        <>
          {/* Add entry form */}
          <form onSubmit={addEntry} className="mt-6 flex flex-col gap-3 rounded-lg border border-[#e8e0d4] bg-white p-4 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="block text-xs font-medium text-[#6B6560]">Student</label>
                <select
                  required
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  className="mt-1 w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
                >
                  <option value="">Select student...</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-[#6B6560]">Cast</label>
                <select
                  value={selectedCast}
                  onChange={(e) => setSelectedCast(e.target.value)}
                  className="mt-1 w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
                >
                  <option value="">No cast assigned</option>
                  {casts.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6560]">Position</label>
                <select
                  value={selectedPosition}
                  onChange={(e) => setSelectedPosition(e.target.value as RoomPosition)}
                  className="mt-1 rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
                >
                  {ROOM_POSITIONS.map((p) => (
                    <option key={p} value={p}>{p} — {POSITION_LABELS[p]}</option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-[#6B6560]">Notes</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional"
                  className="mt-1 w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
                />
              </div>
              <button
                type="submit"
                className="rounded bg-[#8B6914] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d5310]"
              >
                Add
              </button>
            </form>

          {/* Schedule table */}
          <div className="mt-6 overflow-hidden rounded-lg border border-[#e8e0d4]">
            <table className="w-full text-sm">
              <thead className="bg-[#f5f0e8]">
                <tr>
                  <th className="px-4 py-2 text-left font-medium text-[#6B6560]">Spot</th>
                  <th className="px-4 py-2 text-left font-medium text-[#6B6560]">Student</th>
                  <th className="px-4 py-2 text-left font-medium text-[#6B6560]">Cast</th>
                  <th className="px-4 py-2 text-left font-medium text-[#6B6560]">Notes</th>
                  <th className="px-4 py-2 text-right font-medium text-[#6B6560]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e0d4] bg-white">
                {dayEntries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="px-4 py-2 font-mono text-xs font-bold text-[#8B6914]">
                      {entry.position}
                    </td>
                    <td className="px-4 py-2 text-[#2C2824]">
                      {entry.student?.name || "—"}
                    </td>
                    <td className="px-4 py-2 text-[#6B6560]">
                      {entry.cast?.name || "—"}
                    </td>
                    <td className="px-4 py-2 text-[#c4bdb4]">
                      {entry.notes || ""}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => deleteEntry(entry.id)}
                        className="text-sm text-red-500 hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {dayEntries.length === 0 && (
              <p className="p-4 text-center text-sm text-[#c4bdb4]">
                No entries for {activeDay}. Add students above or copy from the previous month.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminSchedulePage() {
  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-[#2C2824]">Schedule</h2>
      <Suspense fallback={<p className="mt-6 text-sm text-[#6B6560]">Loading...</p>}>
        <ScheduleEditor />
      </Suspense>
    </div>
  );
}
