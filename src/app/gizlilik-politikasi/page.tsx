import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Gizlilik Politikası | Demir & Partners Hukuk Bürosu",
  description: "Web sitemizde toplanan bilgilerin kullanımı ve gizlilik politikamız.",
};

export default function GizlilikPolitikasiPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      
      <article className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-semibold text-[#08111f]">
            Gizlilik Politikası
          </h1>
          <p className="mt-4 text-sm text-slate-600">Son güncelleme: 16 Temmuz 2026</p>

          <div className="prose prose-slate mt-8 max-w-none">
            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">1. Genel Bilgiler</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Bu gizlilik politikası, Demir & Partners Hukuk Bürosu web sitesini ziyaret eden kullanıcıların 
              kişisel verilerinin toplanması, kullanılması ve korunması hakkında bilgi vermektedir.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">2. Toplanan Bilgiler</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Web sitemizi ziyaret ettiğinizde veya iletişim formlarımızı doldurduğunuzda aşağıdaki bilgiler 
              toplanabilir:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
              <li>Ad ve soyad</li>
              <li>E-posta adresi</li>
              <li>Telefon numarası</li>
              <li>IP adresi</li>
              <li>Tarayıcı bilgileri</li>
            </ul>

            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">3. Bilgilerin Kullanım Amacı</h2>
            <p className="mt-4 leading-7 text-slate-700">Toplanan bilgiler aşağıdaki amaçlarla kullanılır:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700">
              <li>Hizmet taleplerine cevap vermek</li>
              <li>Randevu taleplerini değerlendirmek</li>
              <li>Hukuki danışmanlık hizmeti sunmak</li>
              <li>Web sitesi kullanım deneyimini iyileştirmek</li>
            </ul>

            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">4. Çerezler (Cookies)</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Web sitemiz, kullanıcı deneyimini iyileştirmek amacıyla çerezler kullanmaktadır. Tarayıcı 
              ayarlarınızdan çerezleri reddedebilir veya silebilirsiniz.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">5. Bilgi Güvenliği</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Kişisel bilgilerinizin güvenliğini sağlamak için gerekli teknik ve idari tedbirleri almaktayız. 
              Bilgileriniz şifreli bağlantılar üzerinden iletilir ve güvenli sunucularda saklanır.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">6. Üçüncü Taraflarla Paylaşım</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Kişisel bilgileriniz, yasal zorunluluklar dışında üçüncü taraflarla paylaşılmaz. Hukuki 
              süreçlerin gerektirdiği durumlarda yetkili mercilerle paylaşılabilir.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">7. Kullanıcı Hakları</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Kişisel verilerinize erişme, düzeltme, silme veya işlenmesine itiraz etme haklarınız bulunmaktadır. 
              Bu haklarınızı kullanmak için bizimle iletişime geçebilirsiniz.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">8. Politika Değişiklikleri</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Bu gizlilik politikası zaman zaman güncellenebilir. Yapılan değişiklikler bu sayfada yayınlanacaktır.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-[#08111f]">9. İletişim</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Gizlilik politikamız hakkında sorularınız için info@demirpartners.av.tr adresinden 
              bize ulaşabilirsiniz.
            </p>
          </div>
        </div>
      </article>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
