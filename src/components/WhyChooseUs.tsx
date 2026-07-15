import { Target, Users, Award, Clock } from "lucide-react";

const reasons = [
  {
    icon: Target,
    title: "Çözüm Odaklı Yaklaşım",
    description: "Her davada müvekkilimizin menfaatini ön planda tutarak en uygun çözümü üretiriz.",
  },
  {
    icon: Users,
    title: "Müvekkil Memnuniyeti",
    description: "%95 müvekkil memnuniyeti ile güvenilir hukuki destek sağlıyoruz.",
  },
  {
    icon: Award,
    title: "Başarı Oranı",
    description: "1000'den fazla başarılı dava ile kanıtlanmış uzmanlık.",
  },
  {
    icon: Clock,
    title: "7/24 Erişilebilirlik",
    description: "Acil durumlarda 7 gün 24 saat ulaşabileceğiniz destek hizmeti.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#08111f] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
            Neden Bizi Tercih Etmelisiniz
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Fark Yaratan Özelliklerimiz
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                  <Icon size={32} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
