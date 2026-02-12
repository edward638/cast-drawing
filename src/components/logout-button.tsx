"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="rounded bg-[#2C2824] px-4 py-2 text-sm text-white font-medium hover:bg-[#3d3832] focus:outline-none focus:ring-2 focus:ring-[#8B6914] focus:ring-offset-2"
    >
      Sign Out
    </button>
  );
}
