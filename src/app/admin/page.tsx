import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: studentCount },
    { count: castCount },
    { count: galleryCount },
  ] = await Promise.all([
    supabase.from("students").select("*", { count: "exact", head: true }),
    supabase.from("casts").select("*", { count: "exact", head: true }),
    supabase.from("cast_gallery").select("*", { count: "exact", head: true }),
  ]);

  const stats = [
    { label: "Students", count: studentCount ?? 0, href: "/admin/students" },
    { label: "Casts", count: castCount ?? 0, href: "/admin/casts" },
    { label: "Gallery Images", count: galleryCount ?? 0, href: "/admin/gallery" },
  ];

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-[#2C2824]">Dashboard</h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-lg border border-[#e8e0d4] bg-white p-6 transition hover:shadow-md"
          >
            <p className="text-3xl font-bold text-[#2C2824]">{stat.count}</p>
            <p className="mt-1 text-sm text-[#6B6560]">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-[#e8e0d4] bg-white p-6">
        <h3 className="font-serif text-lg font-bold text-[#2C2824]">Quick Actions</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/schedule"
            className="rounded-md bg-[#8B6914] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d5310]"
          >
            Edit Schedule
          </Link>
          <Link
            href="/admin/students"
            className="rounded-md border border-[#e8e0d4] px-4 py-2 text-sm font-medium text-[#2C2824] hover:bg-[#f5f0e8]"
          >
            Manage Students
          </Link>
          <Link
            href="/admin/gallery"
            className="rounded-md border border-[#e8e0d4] px-4 py-2 text-sm font-medium text-[#2C2824] hover:bg-[#f5f0e8]"
          >
            Upload Images
          </Link>
        </div>
      </div>
    </div>
  );
}
