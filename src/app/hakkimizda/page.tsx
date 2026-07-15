import { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Scale, Award, Users, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Hakkımızda | Demir & Partners Hukuk Bürosu",
  description: "Demir & Partners hukuk bürosunun hikâyesi, misyonu, vizyonu ve temel değerleri.",
};

export default function HakkimizdaPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <section className="bg-[#f6efe3] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHeader eyebrow="Hakkımızda" title="Güven, şeffaflık ve çözüm odaklı hukuk hizmeti" description="Kuruluşumuzdan bu yana müvekkillerimizin haklarını korumak, hukuk süreçlerini anlaşılır hale getirmek ve güçlü stratejilerle çözüm üretmek için çalışıyoruz." />
          
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="prose prose-lg prose-slate max-w-none">
              <h2 className="text-3xl font-semibold text-[#08111f] mb-4">Misyonumuz</h2>
              <p className="text-lg leading-8 text-slate-700 mb-8">
                Müvekkillerimizin haklarını koruyarak, hukuki süreçleri anlaşılır ve güvenli hale getirerek, 
                hızlı ve etkili çözüm üretmektir. Her müvekkilimize özel ilgi göstererek, onların hukuki 
                sorunlarını en iyi şekilde çözmek için çalışıyoruz.
              </p>

              <h2 className="text-3xl font-semibold text-[#08111f] mb-4 mt-12">Vizyonumuz</h2>
              <p className="text-lg leading-8 text-slate-700 mb-8">
                Hukuk hizmetlerinde güven, kalite ve sonuç odaklı yaklaşımıyla ülke genelinde tercih edilen 
                bir hukuk bürosu olmaktır. Modern hukuk anlayışını geleneksel değerlerle birleştirerek, 
                müvekkillerimize en üst düzeyde hizmet sunmayı hedefliyoruz.
              </p>

              <h2 className="text-3xl font-semibold text-[#08111f] mb-4 mt-12">Temel Değerlerimiz</h2>
              <div className="grid sm:grid-cols-2 gap-6 mt-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4af37] text-white font-semibold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#08111f] text-lg mb-1">Şeffaflık</h3>
                    <p className="text-slate-600 text-base">Müvekkillerimize tüm süreçleri açık ve anlaşılır şekilde aktarıyoruz.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4af37] text-white font-semibold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#08111f] text-lg mb-1">Gizlilik</h3>
                    <p className="text-slate-600 text-base">Müvekkil bilgilerini tam gizlilik içinde koruyoruz.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4af37] text-white font-semibold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#08111f] text-lg mb-1">Güven</h3>
                    <p className="text-slate-600 text-base">Uzun vadeli güven ilişkileri kurarak yanınızda oluyoruz.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4af37] text-white font-semibold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#08111f] text-lg mb-1">Çözüm Odaklılık</h3>
                    <p className="text-slate-600 text-base">Her soruna pratik ve etkili çözümler üretiyoruz.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4af37] text-white font-semibold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#08111f] text-lg mb-1">Deneyimli Ekip</h3>
                    <p className="text-slate-600 text-base">Alanında uzman avukat kadromuzla hizmet veriyoruz.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]"><Scale size={32} /></div>
              <h3 className="mt-4 text-xl font-semibold text-[#08111f]">Dürüstlük</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Size her zaman gerçekçi ve şeffaf bilgi veriyoruz.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]"><Award size={32} /></div>
              <h3 className="mt-4 text-xl font-semibold text-[#08111f]">Profesyonellik</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Her davaya titizlikle hazırlanır ve güçlü strateji kurulur.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]"><Users size={32} /></div>
              <h3 className="mt-4 text-xl font-semibold text-[#08111f]">İletişim</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Süreç boyunca düzenli bilgilendirme ve hızlı yanıt sağlarız.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]"><Clock size={32} /></div>
              <h3 className="mt-4 text-xl font-semibold text-[#08111f]">Erişilebilirlik</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Acil durumlarda 7/24 iletişim desteği sunarız.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#08111f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="text-center"><p className="text-5xl font-semibold text-[#d4af37]">15+</p><p className="mt-2 text-lg text-slate-300">Yıl Deneyim</p><p className="mt-2 text-sm text-slate-400">Hukuk alanında kesintisiz profesyonel hizmet</p></div>
            <div className="text-center"><p className="text-5xl font-semibold text-[#d4af37]">500+</p><p className="mt-2 text-lg text-slate-300">Başarılı Dava</p><p className="mt-2 text-sm text-slate-400">Müvekkillerimiz için kazandığımız süreçler</p></div>
            <div className="text-center"><p className="text-5xl font-semibold text-[#d4af37]">%95</p><p className="mt-2 text-lg text-slate-300">Müvekkil Memnuniyeti</p><p className="mt-2 text-sm text-slate-400">Hizmet kalitesi ve güvenilirliğin göstergesidir</p></div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
