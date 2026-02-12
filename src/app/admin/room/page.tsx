"use client";

import { createClient } from "@/lib/supabase/client";
import type { PositionLayout } from "@/lib/supabase/types";
import { useEffect, useState, useRef, useCallback } from "react";

export default function AdminRoomPage() {
  const supabase = createClient();
  const [layouts, setLayouts] = useState<PositionLayout[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dragging, setDragging] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadLayouts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadLayouts() {
    setLoading(true);
    const { data } = await supabase
      .from("room_position_layouts")
      .select("*")
      .order("position");
    setLayouts((data || []) as PositionLayout[]);
    setLoading(false);
  }

  const handlePointerDown = useCallback(
    (position: string) => (e: React.PointerEvent) => {
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setDragging(position);
    },
    []
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      // Clamp to container bounds with some padding
      const clampedX = Math.max(3, Math.min(97, x));
      const clampedY = Math.max(3, Math.min(97, y));

      setLayouts((prev) =>
        prev.map((l) =>
          l.position === dragging
            ? { ...l, x: Math.round(clampedX * 10) / 10, y: Math.round(clampedY * 10) / 10 }
            : l
        )
      );
    },
    [dragging]
  );

  const handlePointerUp = useCallback(() => {
    setDragging(null);
  }, []);

  async function saveLayouts() {
    setSaving(true);
    for (const layout of layouts) {
      await supabase
        .from("room_position_layouts")
        .update({ x: layout.x, y: layout.y })
        .eq("position", layout.position);
    }
    setSaving(false);
  }

  async function resetLayouts() {
    if (!confirm("Reset all positions to defaults?")) return;
    const defaults: PositionLayout[] = [
      { position: "N1", x: 15, y: 4 },
      { position: "N2", x: 35, y: 4 },
      { position: "N3", x: 55, y: 4 },
      { position: "N4", x: 75, y: 4 },
      { position: "W1", x: 4, y: 45 },
      { position: "C1", x: 30, y: 35 },
      { position: "C2", x: 50, y: 35 },
      { position: "C3", x: 70, y: 35 },
      { position: "T1", x: 50, y: 60 },
      { position: "S1", x: 30, y: 85 },
      { position: "S2", x: 60, y: 85 },
    ];
    setLayouts(defaults);
    setSaving(true);
    for (const layout of defaults) {
      await supabase
        .from("room_position_layouts")
        .update({ x: layout.x, y: layout.y })
        .eq("position", layout.position);
    }
    setSaving(false);
  }

  if (loading) {
    return (
      <div>
        <h2 className="font-serif text-xl font-bold text-[#2C2824]">Room Layout</h2>
        <p className="mt-4 text-sm text-[#6B6560]">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#2C2824]">Room Layout</h2>
          <p className="mt-1 text-sm text-[#6B6560]">
            Drag positions to match the actual room layout. Changes are saved when you click Save.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={resetLayouts}
            className="rounded border border-[#e8e0d4] px-4 py-2 text-sm text-[#6B6560] hover:bg-white"
          >
            Reset
          </button>
          <button
            onClick={saveLayouts}
            disabled={saving}
            className="rounded bg-[#8B6914] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d5310] disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Layout"}
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="relative mt-6 aspect-[4/3] w-full cursor-crosshair select-none rounded-lg border-2 border-dashed border-[#e8e0d4] bg-white"
        style={{ touchAction: "none" }}
      >
        {/* Wall labels */}
        <span className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-medium uppercase tracking-wider text-[#c4bdb4]">
          North Wall
        </span>
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-medium uppercase tracking-wider text-[#c4bdb4]">
          South Wall
        </span>
        <span className="absolute top-1/2 left-2 -translate-y-1/2 -rotate-90 text-xs font-medium uppercase tracking-wider text-[#c4bdb4]">
          West
        </span>
        <span className="absolute top-1/2 right-2 -translate-y-1/2 rotate-90 text-xs font-medium uppercase tracking-wider text-[#c4bdb4]">
          East
        </span>

        {layouts.map((layout) => (
          <div
            key={layout.position}
            onPointerDown={handlePointerDown(layout.position)}
            className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-md border-2 px-3 py-2 text-center select-none active:cursor-grabbing ${
              dragging === layout.position
                ? "z-10 border-[#8B6914] bg-[#8B6914]/10 shadow-lg"
                : "border-[#8B6914]/40 bg-[#8B6914]/5 shadow hover:border-[#8B6914] hover:shadow-md"
            }`}
            style={{
              top: `${layout.y}%`,
              left: `${layout.x}%`,
              touchAction: "none",
            }}
          >
            <span className="text-sm font-bold text-[#8B6914]">{layout.position}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
