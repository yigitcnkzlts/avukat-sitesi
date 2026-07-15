import { Users, Shield, Clock, Lock, FileText, Award } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Uzman Kadro",
    description: "Alanında deneyimli avukat kadromuzla yanınızdayız",
  },
  {
    icon: Shield,
    title: "Güvenilir Hizmet",
    description: "Müvekkillerimize %100 güvenilir hukuki destek",
  },
  {
    icon: Clock,
    title: "Hızlı Çözüm",
    description: "Hukuki süreçlerinizi en hızlı şekilde sonuçlandırıyoruz",
  },
  {
    icon: Lock,
    title: "Gizlilik",
    description: "Tüm bilgileriniz tam gizlilik içinde korunur",
  },
  {
    icon: FileText,
    title: "Şeffaf Süreç",
    description: "Her aşamada sizi bilgilendiriyor, şeffaf çalışıyoruz",
  },
  {
    icon: Award,
    title: "Geniş Deneyim",
    description: "20 yılı aşkın hukuk alanında profesyonel tecrübe",
  },
];

export default function TrustFeatures() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#08111f]">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
