import { Clock3, ShieldCheck, Users2, Scale } from "lucide-react";

const features = [
  {
    title: "Kişiye Özel Danışmanlık",
    description: "Her davayı sizin özel durumunuza göre değerlendirip en doğru stratejiyi oluşturuyorum.",
    icon: Users2,
  },
  {
    title: "Güvenilir Hizmet",
    description: "Müşteri memnuniyetini önceleyerek, etik ve şeffaf hukuk hizmeti sunuyorum.",
    icon: ShieldCheck,
  },
  {
    title: "Hızlı Müdahale",
    description: "Acil durumlarda hızlı değerlendirme yaparak, sürecin kontrolünü ele almaya yardımcı oluyorum.",
    icon: Clock3,
  },
  {
    title: "Geniş Tecrübe",
    description: "Aile, iş, ceza ve ticaret hukukunda uzun yıllara dayanan deneyimle yol gösteriyorum.",
    icon: Scale,
  },
];

export default function Features() {
  return (
    <section className="bg-[#f6efe3] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6a2b]">
            Neden Biz?
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#08111f] sm:text-4xl">
            Güçlü hukuk danışmanlığı ve kurumsal güven.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-[#e4d4b0] bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-[#08111f] p-3 text-[#d4af37]">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-[#08111f]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
