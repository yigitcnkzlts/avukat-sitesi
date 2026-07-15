import Link from "next/link";
import { Mail } from "lucide-react";

const lawyers = [
  {
    name: "Av. Ahmet Demir",
    title: "Kurucu Ortak",
    specialty: "Ceza Hukuku, Ticaret Hukuku",
    description: "20 yıllık deneyimi ile ceza ve ticaret hukuku alanlarında uzman.",
    email: "ahmet.demir@demirpartners.av.tr",
  },
  {
    name: "Av. Zeynep Kaya",
    title: "Kıdemli Avukat",
    specialty: "Aile Hukuku, Miras Hukuku",
    description: "Aile ve miras hukuku konularında 15 yıllık başarılı tecrübe.",
    email: "zeynep.kaya@demirpartners.av.tr",
  },
  {
    name: "Av. Mehmet Arslan",
    title: "Kıdemli Avukat",
    specialty: "İş Hukuku, Gayrimenkul Hukuku",
    description: "İş ve gayrimenkul hukuku alanında 12 yıllık profesyonel deneyim.",
    email: "mehmet.arslan@demirpartners.av.tr",
  },
];

export default function LawyersPreview() {
  return (
    <section className="bg-[#f6efe3] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6a2b]">
            Avukatlarımız
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#08111f] sm:text-4xl">
            Uzman Kadromuz
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Alanında deneyimli avukat kadromuz sizin için çalışıyor
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {lawyers.map((lawyer, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#e4d4b0] bg-white p-6"
            >
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#d4af37]/10 text-2xl font-semibold text-[#d4af37]">
                {lawyer.name.split(" ")[1][0]}
              </div>
              <h3 className="text-xl font-semibold text-[#08111f]">{lawyer.name}</h3>
              <p className="mt-1 text-sm font-medium text-[#8b6a2b]">{lawyer.title}</p>
              <p className="mt-2 text-sm text-slate-600">{lawyer.specialty}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{lawyer.description}</p>
              <a
                href={`mailto:${lawyer.email}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#d4af37] transition hover:text-[#8b6a2b]"
              >
                <Mail size={16} />
                İletişime Geç
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/avukatlarimiz"
            className="inline-flex rounded-full border border-[#d4af37] bg-[#d4af37] px-6 py-3 text-sm font-semibold text-[#08111f] transition hover:bg-[#e8c871]"
          >
            Tüm Avukatlarımız
          </Link>
        </div>
      </div>
    </section>
  );
}
