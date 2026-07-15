import { ArrowRight } from "lucide-react";
import { practiceAreas } from "@/data/practiceAreas";

export default function PracticeAreas() {
  return (
    <section id="practice" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6a2b]">
              Uzmanlık Alanları
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#08111f] sm:text-4xl">
              Her alanı kapsayan güçlü ve stratejik hukuki çözüm.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600">
            Müşterilerimizin ihtiyaçlarına göre alanında uzman avukatlarımızla kapsamlı danışmanlık ve dava temsilini birlikte sunuyoruz.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {practiceAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="group rounded-3xl border border-slate-200 bg-[#fbf7ef] p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#d4af37] hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-[#08111f] p-3 text-[#d4af37] transition group-hover:scale-105">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-[#08111f]">{area.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{area.description}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#8b6a2b]">
                  Detaylı İncele
                  <ArrowRight size={16} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
