import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni | Demir & Partners Hukuk Bürosu",
  description:
    "Demir & Partners Hukuk Bürosu kişisel verilerin korunması ve işlenmesi hakkında aydınlatma metni.",
};

const sections = [
  {
    title: "1. Veri Sorumlusu",
    content: (
      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel
        verileriniz, veri sorumlusu sıfatıyla Demir & Partners Hukuk Bürosu
        tarafından aşağıda açıklanan amaçlar doğrultusunda işlenebilecektir.
      </p>
    ),
  },
  {
    title: "2. İşlenen Kişisel Veriler",
    content: (
      <ul>
        <li>Ad ve soyad bilgileri</li>
        <li>Telefon numarası ve e-posta adresi</li>
        <li>Randevu tarihi ve görüşme tercihi</li>
        <li>İletişim veya randevu formunda paylaşılan bilgiler</li>
        <li>Hukuki danışmanlık talebine ilişkin açıklamalar</li>
        <li>İşlem güvenliği ve internet sitesi kullanım bilgileri</li>
      </ul>
    ),
  },
  {
    title: "3. Kişisel Verilerin İşlenme Amaçları",
    content: (
      <>
        <p>Kişisel verileriniz aşağıdaki amaçlarla işlenebilir:</p>

        <ul>
          <li>İletişim ve randevu taleplerinin değerlendirilmesi</li>
          <li>Hukuki danışmanlık hizmetlerinin yürütülmesi</li>
          <li>Müvekkil ilişkilerinin kurulması ve yönetilmesi</li>
          <li>Yetkili kişi ve kurumlara bilgi verilmesi</li>
          <li>Hukuki ve ticari güvenliğin sağlanması</li>
          <li>Mevzuattan doğan yükümlülüklerin yerine getirilmesi</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Kişisel Verilerin Toplanma Yöntemi ve Hukuki Sebebi",
    content: (
      <>
        <p>
          Kişisel verileriniz; internet sitesindeki iletişim ve randevu
          formları, telefon, e-posta, WhatsApp ve yüz yüze görüşmeler aracılığıyla
          elektronik veya fiziki ortamda toplanabilir.
        </p>

        <p>
          Verileriniz; kanunlarda açıkça öngörülmesi, hukuki yükümlülüklerin
          yerine getirilmesi, bir hakkın tesisi, kullanılması veya korunması,
          sözleşmenin kurulması veya uygulanması ve veri sorumlusunun meşru
          menfaatleri hukuki sebeplerine dayanılarak işlenebilir.
        </p>
      </>
    ),
  },
  {
    title: "5. Kişisel Verilerin Aktarılması",
    content: (
      <p>
        Kişisel verileriniz, yalnızca gerekli olması hâlinde ve mevzuata uygun
        olarak mahkemeler, icra müdürlükleri, barolar, noterler, yetkili kamu
        kurumları, danışmanlar, hizmet sağlayıcılar ve hukuki sürecin tarafları
        ile paylaşılabilir.
      </p>
    ),
  },
  {
    title: "6. Kişisel Verilerin Saklanması",
    content: (
      <p>
        Kişisel verileriniz, işlenme amaçlarının gerektirdiği süre boyunca ve
        ilgili mevzuatta belirtilen yasal saklama sürelerine uygun olarak
        muhafaza edilir. Saklama süresinin sona ermesi hâlinde veriler silinir,
        yok edilir veya anonim hâle getirilir.
      </p>
    ),
  },
  {
    title: "7. İlgili Kişinin Hakları",
    content: (
      <>
        <p>
          KVKK’nın 11. maddesi kapsamında kişisel veri sahipleri aşağıdaki
          haklara sahiptir:
        </p>

        <ul>
          <li>Kişisel verilerinin işlenip işlenmediğini öğrenme</li>
          <li>İşlenmişse buna ilişkin bilgi talep etme</li>
          <li>İşlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme</li>
          <li>Verilerin aktarıldığı üçüncü kişileri bilme</li>
          <li>Eksik veya yanlış işlenen verilerin düzeltilmesini isteme</li>
          <li>Şartları oluşmuşsa verilerin silinmesini veya yok edilmesini isteme</li>
          <li>Yapılan işlemlerin üçüncü kişilere bildirilmesini isteme</li>
          <li>Otomatik analiz sonucu ortaya çıkan olumsuz sonuçlara itiraz etme</li>
          <li>Kanuna aykırı işlem nedeniyle zararın giderilmesini talep etme</li>
        </ul>
      </>
    ),
  },
  {
    title: "8. Başvuru Yöntemi",
    content: (
      <p>
        KVKK kapsamındaki taleplerinizi kimliğinizi doğrulayan bilgilerle
        birlikte{" "}
        <a
          href="mailto:info@demirpartners.av.tr"
          className="font-semibold text-[#b8873d] hover:underline"
        >
          info@demirpartners.av.tr
        </a>{" "}
        adresine e-posta göndererek veya Levent Mahallesi, Büyükdere Caddesi
        No:123, Beşiktaş / İstanbul adresine yazılı başvuruda bulunarak
        iletebilirsiniz.
      </p>
    ),
  },
];

export default function KVKKPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f6f1] text-slate-900">
        <section className="bg-[#071827] pb-16 pt-32 text-white">
          <div className="mx-auto max-w-4xl px-5">
            <p className="font-semibold uppercase tracking-[0.2em] text-[#d5a253]">
              Yasal Bilgilendirme
            </p>

            <h1 className="mt-4 font-serif text-4xl font-bold md:text-5xl">
              KVKK Aydınlatma Metni
            </h1>

            <p className="mt-4 text-sm text-white/60">
              Son güncelleme: 16 Temmuz 2026
            </p>
          </div>
        </section>

        <article className="py-16">
          <div className="mx-auto max-w-4xl px-5">
            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
              <p className="leading-8 text-slate-600">
                Bu aydınlatma metni, Demir & Partners Hukuk Bürosu tarafından
                kişisel verilerin hangi amaçlarla ve hangi yöntemlerle
                işlendiği konusunda bilgi vermek amacıyla hazırlanmıştır.
              </p>

              <div className="mt-10 space-y-10">
                {sections.map((section) => (
                  <section key={section.title}>
                    <h2 className="font-serif text-2xl font-bold text-[#071827]">
                      {section.title}
                    </h2>

                    <div className="mt-3 h-1 w-14 bg-[#d5a253]" />

                    <div className="mt-5 space-y-4 leading-8 text-slate-600 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                      {section.content}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 rounded-xl border-l-4 border-[#d5a253] bg-[#faf8f3] p-6">
                <p className="text-sm leading-7 text-slate-600">
                  Bu metindeki hukuk bürosu unvanı, adres, e-posta ve veri
                  işleme süreçleri örnek olarak hazırlanmıştır. Site
                  yayınlanmadan önce gerçek bilgiler ve fiilî veri işleme
                  faaliyetleri doğrultusunda güncellenmelidir.
                </p>
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}