"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/uzmanlik-alanlari", label: "Uzmanlık Alanları" },
  { href: "/avukatlarimiz", label: "Avukatlarımız" },
  { href: "/blog", label: "Blog" },
  { href: "/sik-sorulan-sorular", label: "SSS" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08111f]/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] shadow-lg shadow-[#d4af37]/10">
            ⚖
          </div>
          <div>
            <p className="text-lg font-semibold text-white">Aydın & Partners</p>
            <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">
              Hukuk Bürosu
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition ${
                pathname === link.href
                  ? "text-[#d4af37]"
                  : "text-slate-300 hover:text-[#d4af37]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            href="/randevu"
            className="rounded-full border border-[#d4af37] bg-[#d4af37] px-5 py-2.5 text-sm font-semibold text-[#08111f] transition hover:bg-[#e8c871]"
          >
            Randevu Al
          </Link>
        </div>

        <button
          className="rounded-full border border-white/15 p-2 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Menü"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#08111f] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  pathname === link.href
                    ? "text-[#d4af37]"
                    : "text-slate-300 hover:text-[#d4af37]"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/randevu"
              className="mt-2 inline-flex rounded-full border border-[#d4af37] bg-[#d4af37] px-4 py-2 text-sm font-semibold text-[#08111f]"
              onClick={() => setOpen(false)}
            >
              Randevu Al
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
