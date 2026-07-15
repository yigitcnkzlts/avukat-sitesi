import Link from "next/link";
import { Scale, Shield, Eye, Target } from "lucide-react";

const values = [
  {
    icon: Scale,
    title: "Adalet",
    description: "Her davada adaletin temsilcisi olarak çalışıyoruz.",
  },
  {
    icon: Shield,
    title: "Güven",
    description: "Müvekkillerimizle güven temelli ilişkiler kuruyoruz.",
  },
  {
    icon: Eye,
    title: "Şeffaflık",
    description: "Tüm süreçlerde tam şeffaflık sağlıyoruz.",
  },
  {
    icon: Target,
    title: "Çözüm Odaklılık",
    description: "En etkili çözümleri üretmek için çalışıyoruz.",
  },
];

export default function AboutPreview() {
  return (
    <section className="bg-[#f6efe3] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6a2b]">
              Hakkımızda
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#08111f] sm:text-4xl">
              Demir & Partners Hukuk Bürosu
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              20 yılı aşkın deneyimimizle bireysel ve kurumsal müvekkillerimize güvenilir, 
              şeffaf ve çözüm odaklı hukuki danışmanlık hizmeti sunuyoruz.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Uzman avukat kadromuz, geniş uzmanlık alanları ve başarılı dava geçmişimizle 
              her türlü hukuki sorununuzda yanınızdayız.
            </p>
            <div className="mt-8">
              <Link
                href="/hakkimizda"
                className="inline-flex rounded-full border border-[#d4af37] bg-[#d4af37] px-6 py-3 text-sm font-semibold text-[#08111f] transition hover:bg-[#e8c871]"
              >
                Daha Fazla Bilgi
              </Link>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#e4d4b0] bg-white p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#08111f]">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
