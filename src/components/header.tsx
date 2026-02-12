import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function Header() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <header className="border-b border-[#e8e0d4] bg-white/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-xl font-bold text-[#2C2824]">
          Drawing from the Cast
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/schedule" className="text-sm font-medium text-[#6B6560] hover:text-[#2C2824]">
            Schedule
          </Link>
          <Link href="/gallery" className="text-sm font-medium text-[#6B6560] hover:text-[#2C2824]">
            Gallery
          </Link>
          {user && (
            <Link href="/admin" className="text-sm font-medium text-[#8B6914] hover:text-[#6d5310]">
              Admin
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
