import { Phone, FileText, Users, Gavel, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "İlk İletişim",
    description: "Telefon, e-posta veya online randevu ile bize ulaşın.",
  },
  {
    icon: FileText,
    title: "Durum Analizi",
    description: "Hukuki durumunuzu detaylı şekilde analiz ediyoruz.",
  },
  {
    icon: Users,
    title: "Strateji Belirleme",
    description: "Size özel çözüm stratejisi geliştiriyoruz.",
  },
  {
    icon: Gavel,
    title: "Süreç Yönetimi",
    description: "Tüm hukuki süreci profesyonelce yönetiyoruz.",
  },
  {
    icon: CheckCircle,
    title: "Sonuç ve Takip",
    description: "Davanızı sonuçlandırıp gerekli takipleri yapıyoruz.",
  },
];

export default function WorkProcess() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6a2b]">
            Çalışma Sürecimiz
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#08111f] sm:text-4xl">
            Nasıl Çalışıyoruz?
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            5 adımda hukuki süreçlerinizi yönetiyoruz
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="text-center">
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37]">
                  <Icon size={32} />
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#d4af37] text-sm font-semibold text-[#08111f]">
                    {index + 1}
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#08111f]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
