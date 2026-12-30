"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "홈" },
  { href: "/library", label: "자료실" },
  { href: "/lectures", label: "강의 문의" },
];

export default function MobileQuickNav() {
  const pathname = usePathname();
  if (pathname.includes("/present")) return null;

  return (
    <nav
      aria-label="빠른 이동"
      className="print-hide fixed inset-x-3 bottom-3 z-30 grid grid-cols-3 gap-2 rounded-2xl border border-black/10 bg-white/95 p-2 shadow-lg backdrop-blur lg:hidden"
    >
      {links.map((link) => {
        const active =
          link.href === "/"
            ? pathname === "/"
            : pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-12 items-center justify-center rounded-xl text-sm font-bold ${
              active ? "bg-[#111] text-white" : "text-[#444] hover:bg-black/5"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
