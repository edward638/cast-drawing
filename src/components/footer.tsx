import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#e8e0d4] bg-[#2C2824] text-[#c4bdb4]">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div>
            <p className="font-serif text-lg text-white">Drawing from the Cast</p>
            <p className="mt-1 text-sm">
              Art Students League of New York
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:items-end">
            <a
              href="https://studioclasses.artstudentsleague.org/course/Padwe-Drawing-from-the-Cast_cd_4195_7101"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#d4a843] hover:text-[#e8c06a]"
            >
              Enroll in Class
            </a>
            <Link href="/login" className="text-xs text-[#8a847c] hover:text-[#c4bdb4]">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
