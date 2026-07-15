import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-[#08111f] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-linear-to-br from-[#d4af37] to-[#b8941f] px-8 py-16 text-center sm:px-12">
          <h2 className="text-3xl font-semibold text-[#08111f] sm:text-4xl">
            Hukuki Sorunlarınız İçin Hemen İletişime Geçin
          </h2>
          <p className="mt-4 text-lg text-[#08111f]/80">
            Uzman avukat kadromuz sizin için burada. İlk danışma ücretsizdir.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/randevu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#08111f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0a1529]"
            >
              Online Randevu Al
              <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+905551234567"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#08111f] bg-transparent px-6 py-3 text-sm font-semibold text-[#08111f] transition hover:bg-[#08111f] hover:text-white"
            >
              <Phone size={18} />
              Hemen Ara: 0555 123 45 67
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
