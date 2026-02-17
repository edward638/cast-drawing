import type { ScheduleEntry, PositionLayout } from "@/lib/supabase/types";

interface RoomMapProps {
  entries: ScheduleEntry[];
  layouts: PositionLayout[];
}

export default function RoomMap({ entries, layouts }: RoomMapProps) {
  // Group entries by position (multiple students can share a position)
  const entriesByPosition = new Map<string, ScheduleEntry[]>();
  for (const entry of entries) {
    const existing = entriesByPosition.get(entry.position) || [];
    existing.push(entry);
    entriesByPosition.set(entry.position, existing);
  }

  return (
    <div className="relative aspect-square min-h-[500px] w-full rounded-lg border border-[#e8e0d4] bg-white">
      {/* Wall labels */}
      <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-xs font-medium uppercase tracking-wider text-[#c4bdb4]">
        North Wall
      </span>
      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-xs font-medium uppercase tracking-wider text-[#c4bdb4]">
        South Wall
      </span>
      <span className="absolute top-1/2 left-2 -translate-y-1/2 -rotate-90 text-xs font-medium uppercase tracking-wider text-[#c4bdb4]">
        West
      </span>

      {layouts.map((layout) => {
        const posEntries = entriesByPosition.get(layout.position) || [];
        const occupied = posEntries.length > 0;

        return (
          <div
            key={layout.position}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ top: `${layout.y}%`, left: `${layout.x}%` }}
          >
            <div
              className={`flex flex-col items-center rounded-md border px-2.5 py-1.5 text-center ${
                occupied
                  ? "border-[#8B6914]/30 bg-[#8B6914]/5"
                  : "border-[#e8e0d4] bg-[#f5f0e8]"
              }`}
            >
              <span className="text-xs font-bold text-[#8B6914]">{layout.position}</span>
              {posEntries.length > 0 ? (
                posEntries.map((entry) => (
                  <div key={entry.id} className="mt-0.5">
                    <span className="block max-w-[100px] truncate text-xs font-medium text-[#2C2824]">
                      {entry.student?.name?.split(" ")[0]}
                    </span>
                    <span className="block max-w-[100px] truncate text-[10px] text-[#6B6560]">
                      {entry.cast?.name
                        ? entry.cast.name.split(" ").slice(0, 2).join(" ")
                        : "—"}
                    </span>
                  </div>
                ))
              ) : (
                <span className="text-[10px] text-[#c4bdb4]">Open</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
