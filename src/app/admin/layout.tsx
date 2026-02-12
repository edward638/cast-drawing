import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "@/components/logout-button";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#2C2824]">Admin</h1>
          <p className="text-sm text-[#6B6560]">{user?.email}</p>
        </div>
        <LogoutButton />
      </div>

      <nav className="mb-8 flex gap-1 rounded-lg border border-[#e8e0d4] bg-white p-1">
        {[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/students", label: "Students" },
          { href: "/admin/casts", label: "Casts" },
          { href: "/admin/schedule", label: "Schedule" },
          { href: "/admin/gallery", label: "Gallery" },
          { href: "/admin/room", label: "Room Layout" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-4 py-2 text-sm font-medium text-[#6B6560] hover:bg-[#f5f0e8] hover:text-[#2C2824]"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {children}
    </div>
  );
}
