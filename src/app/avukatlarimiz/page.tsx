import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Mail, Award, Briefcase } from "lucide-react";

export const metadata = {
  title: "Avukatlarımız | Demir & Partners Hukuk Bürosu",
  description: "Uzman avukat kadromuz ve uzmanlık alanları hakkında detaylı bilgi.",
};

const lawyers = [
  {
    name: "Av. Ahmet Demir",
    title: "Kurucu Ortak",
    specialty: "Ceza Hukuku, Ticaret Hukuku",
    description: "İstanbul Üniversitesi Hukuk Fakültesi mezunu. 20 yıldır ceza ve ticaret hukuku alanlarında faaliyet göstermektedir. Yüksek Lisans derecesini Ceza Hukuku alanında almıştır.",
    email: "ahmet.demir@demirpartners.av.tr",
    experience: "20",
    cases: "500+",
  },
  {
    name: "Av. Zeynep Kaya",
    title: "Kıdemli Avukat",
    specialty: "Aile Hukuku, Miras Hukuku",
    description: "Ankara Üniversitesi Hukuk Fakültesi mezunu. Aile ve miras hukuku konularında 15 yıllık deneyime sahiptir. Boşanma, velayet ve miras paylaşımı davalarında uzmanlaşmıştır.",
    email: "zeynep.kaya@demirpartners.av.tr",
    experience: "15",
    cases: "400+",
  },
  {
    name: "Av. Mehmet Arslan",
    title: "Kıdemli Avukat",
    specialty: "İş Hukuku, Gayrimenkul Hukuku",
    description: "Marmara Üniversitesi Hukuk Fakültesi mezunu. İş ve gayrimenkul hukuku alanında 12 yıldır hizmet vermektedir. İşe iade, kıdem ve ihbar tazminatı davalarında başarılı bir geçmişe sahiptir.",
    email: "mehmet.arslan@demirpartners.av.tr",
    experience: "12",
    cases: "350+",
  },
];

export default function AvukatlarimizPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-[#08111f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Avukatlarımız
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Alanında uzman, deneyimli avukat kadromuz
            </p>
          </div>
        </div>
      </section>

      {/* Lawyers Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {lawyers.map((lawyer, index) => (
              <div
                key={index}
                className="grid gap-8 rounded-3xl border border-slate-200 bg-slate-50 p-8 lg:grid-cols-[200px_1fr]"
              >
                <div className="flex flex-col items-center justify-center">
                  <div className="flex h-40 w-40 items-center justify-center rounded-full bg-linear-to-br from-[#d4af37] to-[#b8941f] text-5xl font-semibold text-white shadow-xl">
                    {lawyer.name.split(" ")[1][0]}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-[#08111f]">{lawyer.name}</h2>
                  <p className="mt-1 text-lg font-medium text-[#8b6a2b]">{lawyer.title}</p>
                  <p className="mt-2 text-sm text-[#d4af37]">{lawyer.specialty}</p>
                  
                  <p className="mt-4 leading-7 text-slate-700">{lawyer.description}</p>

                  <div className="mt-6 flex flex-wrap gap-6">
                    <div className="flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                        <Award size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Deneyim</p>
                        <p className="font-semibold text-[#08111f]">{lawyer.experience} Yıl</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                        <Briefcase size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Başarılı Dava</p>
                        <p className="font-semibold text-[#08111f]">{lawyer.cases}</p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={`mailto:${lawyer.email}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37] bg-[#d4af37] px-6 py-2.5 text-sm font-semibold text-[#08111f] transition hover:bg-[#e8c871]"
                  >
                    <Mail size={16} />
                    İletişime Geç
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
