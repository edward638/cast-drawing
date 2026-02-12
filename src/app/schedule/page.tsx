import { createClient } from "@/lib/supabase/server";
import type { ScheduleEntry, PositionLayout } from "@/lib/supabase/types";
import MonthSelector from "@/components/month-selector";
import RoomMap from "@/components/room-map";
import { Suspense } from "react";

function getCurrentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export default async function SchedulePage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const params = await searchParams;
  const month = params.month || getCurrentMonth();

  const supabase = await createClient();
  const [{ data: entries }, { data: layoutData }] = await Promise.all([
    supabase
      .from("schedule_entries")
      .select("*, student:students(*), cast:casts(*)")
      .eq("month", month)
      .order("position"),
    supabase
      .from("room_position_layouts")
      .select("*")
      .order("position"),
  ]);

  const layouts = (layoutData || []) as PositionLayout[];

  const scheduleEntries = (entries || []) as ScheduleEntry[];
  const mondayEntries = scheduleEntries.filter((e) => e.day === "monday");
  const tuesdayEntries = scheduleEntries.filter((e) => e.day === "tuesday");

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <h1 className="font-serif text-3xl font-bold text-[#2C2824]">
          Class Schedule
        </h1>
        <Suspense>
          <MonthSelector currentMonth={month} />
        </Suspense>
      </div>

      <div className="mt-10 space-y-14">
        {/* Monday */}
        <section>
          <h2 className="mb-4 font-serif text-xl font-bold text-[#2C2824]">Monday</h2>
          <div className="mx-auto max-w-3xl">
            <RoomMap entries={mondayEntries} layouts={layouts} />
          </div>
          <div className="mt-6">
            <ScheduleTable entries={mondayEntries} />
          </div>
        </section>

        {/* Tuesday */}
        <section>
          <h2 className="mb-4 font-serif text-xl font-bold text-[#2C2824]">Tuesday</h2>
          <div className="mx-auto max-w-3xl">
            <RoomMap entries={tuesdayEntries} layouts={layouts} />
          </div>
          <div className="mt-6">
            <ScheduleTable entries={tuesdayEntries} />
          </div>
        </section>
      </div>

      {scheduleEntries.length === 0 && (
        <p className="mt-10 text-center text-[#6B6560]">
          No schedule entries for this month yet.
        </p>
      )}
    </div>
  );
}

function ScheduleTable({ entries }: { entries: ScheduleEntry[] }) {
  if (entries.length === 0) {
    return <p className="text-sm text-[#c4bdb4]">No students scheduled.</p>;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#e8e0d4]">
      <table className="w-full text-sm">
        <thead className="bg-[#f5f0e8]">
          <tr>
            <th className="px-3 py-2 text-left font-medium text-[#6B6560]">Spot</th>
            <th className="px-3 py-2 text-left font-medium text-[#6B6560]">Student</th>
            <th className="px-3 py-2 text-left font-medium text-[#6B6560]">Cast</th>
            <th className="px-3 py-2 text-left font-medium text-[#6B6560]">Notes</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e8e0d4] bg-white">
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td className="px-3 py-2 font-mono text-xs font-bold text-[#8B6914]">
                {entry.position}
              </td>
              <td className="px-3 py-2 text-[#2C2824]">
                {entry.student?.name || "—"}
              </td>
              <td className="px-3 py-2 text-[#6B6560]">
                {entry.cast?.name || "—"}
              </td>
              <td className="px-3 py-2 text-[#c4bdb4]">
                {entry.notes || ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
