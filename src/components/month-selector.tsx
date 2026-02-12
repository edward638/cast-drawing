"use client";

import { useRouter, useSearchParams } from "next/navigation";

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

export default function MonthSelector({ currentMonth }: { currentMonth: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function navigate(month: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("month", month);
    router.push(`?${params.toString()}`);
  }

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => navigate(addMonths(currentMonth, -1))}
        className="rounded border border-[#e8e0d4] px-3 py-1.5 text-sm text-[#6B6560] hover:bg-white"
      >
        Previous
      </button>
      <span className="min-w-[180px] text-center font-serif text-lg font-semibold text-[#2C2824]">
        {formatMonth(currentMonth)}
      </span>
      <button
        onClick={() => navigate(addMonths(currentMonth, 1))}
        className="rounded border border-[#e8e0d4] px-3 py-1.5 text-sm text-[#6B6560] hover:bg-white"
      >
        Next
      </button>
    </div>
  );
}
