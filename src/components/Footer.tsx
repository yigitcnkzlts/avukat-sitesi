import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/avukatlarimiz", label: "Avukatlarımız" },
  { href: "/blog", label: "Blog" },
];

const practiceAreas = [
  { href: "/uzmanlik-alanlari", label: "Aile Hukuku" },
  { href: "/uzmanlik-alanlari", label: "Ceza Hukuku" },
  { href: "/uzmanlik-alanlari", label: "İş Hukuku" },
  { href: "/uzmanlik-alanlari", label: "Ticaret Hukuku" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#e8ddbf] bg-[#08111f] py-12 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* About */}
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37]">
              ⚖
            </div>
            <div>
              <p className="text-lg font-semibold text-white">Demir & Partners</p>
              <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">
                Hukuk Bürosu
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Güvenilir, şeffaf ve çözüm odaklı hukuki danışmanlık hizmeti.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-[#d4af37] hover:text-[#08111f]"
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-[#d4af37] hover:text-[#08111f]"
              aria-label="Instagram"
            >
              IG
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
            Hızlı Bağlantılar
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-[#d4af37]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Practice Areas */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
            Uzmanlık Alanları
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {practiceAreas.map((area, index) => (
              <li key={index}>
                <Link href={area.href} className="transition hover:text-[#d4af37]">
                  {area.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
            İletişim
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-1 shrink-0" />
              <a href="tel:+905551234567" className="transition hover:text-[#d4af37]">
                +90 555 123 45 67
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-1 shrink-0" />
              <a href="mailto:info@demirpartners.av.tr" className="transition hover:text-[#d4af37]">
                info@demirpartners.av.tr
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 shrink-0" />
              <span>Levent Mahallesi, Büyükdere Caddesi No:123, Beşiktaş / İstanbul</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={16} className="mt-1 shrink-0" />
              <span>Pazartesi - Cuma<br />09:00 - 18:00</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
          <p>© 2026 Demir & Partners Hukuk Bürosu. Tüm hakları saklıdır.</p>
          <div className="flex gap-6">
            <Link href="/kvkk" className="transition hover:text-[#d4af37]">
              KVKK
            </Link>
            <Link href="/gizlilik-politikasi" className="transition hover:text-[#d4af37]">
              Gizlilik Politikası
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
