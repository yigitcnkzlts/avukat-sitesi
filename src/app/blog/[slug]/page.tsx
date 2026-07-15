import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Scale,
  User,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type BlogPost = {
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  sections: {
    title: string;
    paragraphs?: string[];
    items?: string[];
    subsections?: {
      title: string;
      paragraphs: string[];
    }[];
  }[];
};

const posts: Record<string, BlogPost> = {
  "bosanma-davasi-sureci": {
    title: "Boşanma Davası Süreci Nasıl İlerler?",
    description:
      "Anlaşmalı ve çekişmeli boşanma davalarının aşamaları, gerekli belgeler, yetkili mahkeme ve dava süreci hakkında temel bilgiler.",
    date: "15 Temmuz 2026",
    author: "Av. Zeynep Kaya",
    category: "Aile Hukuku",
    readTime: "8 dakika",
    sections: [
      {
        title: "Boşanma Davası Nedir?",
        paragraphs: [
          "Boşanma davası, evlilik birliğinin mahkeme kararıyla yasal olarak sona erdirilmesi amacıyla açılan bir aile hukuku davasıdır. Türk Medeni Kanunu kapsamında boşanmanın gerçekleşebilmesi için kanunda belirtilen boşanma sebeplerinden en az birinin mevcut olması gerekir.",
          "Boşanma sürecinde yalnızca evlilik birliğinin sona ermesi değil; velayet, nafaka, maddi ve manevi tazminat, mal paylaşımı ve kişisel ilişki kurulması gibi önemli konular da gündeme gelebilir.",
        ],
      },
      {
        title: "Boşanma Davası Türleri",
        subsections: [
          {
            title: "Anlaşmalı Boşanma",
            paragraphs: [
              "Anlaşmalı boşanma, eşlerin boşanma ve boşanmanın mali sonuçları konusunda ortak bir karara vardığı dava türüdür. Evliliğin en az bir yıl sürmüş olması gerekir.",
              "Tarafların velayet, nafaka, tazminat ve mal paylaşımı gibi konuları içeren bir anlaşmalı boşanma protokolü hazırlaması ve duruşmada boşanma iradelerini bizzat açıklaması gerekir.",
              "Dosyada eksiklik bulunmaması ve hâkimin protokolü uygun görmesi hâlinde süreç genellikle çekişmeli boşanma davalarına göre daha kısa sürer.",
            ],
          },
          {
            title: "Çekişmeli Boşanma",
            paragraphs: [
              "Çekişmeli boşanma, eşlerin boşanma konusunda veya boşanmanın sonuçlarında anlaşamadığı durumlarda açılır.",
              "Taraflar; kusur, velayet, nafaka, tazminat ve diğer talepler bakımından farklı görüşlere sahip olabilir. Bu nedenle dilekçeler, deliller, tanık beyanları ve uzman raporları sürecin önemli parçalarıdır.",
              "Çekişmeli davaların süresi; dosyanın kapsamına, delillerin toplanmasına, tanık sayısına ve mahkemenin iş yoğunluğuna göre değişebilir.",
            ],
          },
        ],
      },
      {
        title: "Boşanma Sebepleri",
        paragraphs: [
          "Türk Medeni Kanunu’nda boşanma sebepleri özel ve genel boşanma sebepleri olarak düzenlenmiştir. Her olay kendi koşulları içinde değerlendirilmelidir.",
        ],
        items: [
          "Zina",
          "Hayata kast, pek kötü veya onur kırıcı davranış",
          "Suç işleme ve haysiyetsiz hayat sürme",
          "Terk",
          "Akıl hastalığı",
          "Evlilik birliğinin temelinden sarsılması",
        ],
      },
      {
        title: "Dava Açmadan Önce Hazırlanması Gerekenler",
        paragraphs: [
          "Boşanma davası açılmadan önce taleplerin, mevcut delillerin ve hukuki risklerin ayrıntılı biçimde değerlendirilmesi önemlidir.",
          "Dava dilekçesinde ileri sürülmeyen veya zamanında sunulmayan bazı iddia ve deliller daha sonra kullanılamayabilir. Bu nedenle dava stratejisinin başlangıçta doğru kurulması gerekir.",
        ],
        items: [
          "Kimlik ve iletişim bilgileri",
          "Evlilik ve çocuklara ilişkin bilgiler",
          "Tarafların ekonomik ve sosyal durumuna ilişkin belgeler",
          "Mesajlar, e-postalar ve hukuka uygun diğer dijital deliller",
          "Tanık isimleri ve iletişim bilgileri",
          "Mali talepleri destekleyen gelir ve gider belgeleri",
          "Varsa şiddet, tehdit veya uzaklaştırma kararlarına ilişkin kayıtlar",
        ],
      },
      {
        title: "Boşanma Davası Nasıl Açılır?",
        paragraphs: [
          "Boşanma davası, usulüne uygun olarak hazırlanan dava dilekçesinin görevli ve yetkili aile mahkemesine sunulmasıyla açılır. Aile mahkemesinin bulunmadığı yerlerde asliye hukuk mahkemesi, aile mahkemesi sıfatıyla görev yapar.",
          "Dava dilekçesinde taraf bilgileri, olayların özeti, boşanma sebebi, deliller ve sonuç talepleri açık şekilde belirtilmelidir.",
        ],
      },
      {
        title: "Yetkili Mahkeme",
        paragraphs: [
          "Boşanma davalarında genel olarak eşlerden birinin yerleşim yeri mahkemesi veya eşlerin davadan önce son altı aydır birlikte oturdukları yer mahkemesi yetkilidir.",
          "Yetki konusu dosyanın özelliklerine göre ayrıca değerlendirilmelidir.",
        ],
      },
      {
        title: "Dava Sürecinin Aşamaları",
        items: [
          "Dava dilekçesinin hazırlanması ve mahkemeye sunulması",
          "Dilekçenin karşı tarafa tebliğ edilmesi",
          "Cevap, cevaba cevap ve ikinci cevap dilekçelerinin sunulması",
          "Ön inceleme duruşmasının yapılması",
          "Delillerin toplanması ve tanıkların dinlenmesi",
          "Gerekli görülürse sosyal inceleme veya bilirkişi raporu alınması",
          "Tahkikatın tamamlanması",
          "Sözlü yargılama ve karar aşaması",
          "Gerekli hâllerde istinaf ve temyiz başvuruları",
        ],
      },
      {
        title: "Çocukların Velayeti",
        paragraphs: [
          "Velayet konusunda temel ölçüt çocuğun üstün yararıdır. Mahkeme; çocuğun yaşı, eğitimi, sağlık durumu, ebeveynlerle ilişkisi ve yaşam koşulları gibi birçok unsuru birlikte değerlendirir.",
          "Velayeti kendisine verilmeyen ebeveyn ile çocuk arasında kişisel ilişki kurulmasına karar verilebilir. Ayrıca çocuğun bakım ve eğitim giderlerine katılım amacıyla iştirak nafakası hükmedilebilir.",
        ],
      },
      {
        title: "Nafaka Türleri",
        subsections: [
          {
            title: "Tedbir Nafakası",
            paragraphs: [
              "Dava devam ederken eşin veya çocukların geçici ihtiyaçlarının karşılanması amacıyla hükmedilebilir.",
            ],
          },
          {
            title: "Yoksulluk Nafakası",
            paragraphs: [
              "Boşanma nedeniyle yoksulluğa düşecek olan ve kusuru daha ağır olmayan eş lehine belirli şartlarla hükmedilebilir.",
            ],
          },
          {
            title: "İştirak Nafakası",
            paragraphs: [
              "Velayeti kendisine verilmeyen ebeveynin, çocuğun bakım ve eğitim giderlerine katkı sağlaması amacıyla ödenir.",
            ],
          },
        ],
      },
      {
        title: "Maddi ve Manevi Tazminat",
        paragraphs: [
          "Boşanma nedeniyle mevcut veya beklenen menfaatleri zarar gören kusursuz ya da daha az kusurlu taraf maddi tazminat talep edebilir.",
          "Boşanmaya sebep olan olaylar nedeniyle kişilik hakları saldırıya uğrayan taraf ise manevi tazminat isteyebilir. Tazminat miktarı belirlenirken tarafların ekonomik durumları, kusur oranları ve olayların ağırlığı değerlendirilir.",
        ],
      },
      {
        title: "Mal Paylaşımı",
        paragraphs: [
          "Mal paylaşımı, boşanma davasından ayrı bir hukuki süreçtir. Evlilik içinde edinilen malların hangi mal rejimine tabi olduğu ve kişisel mal niteliğinde olup olmadığı incelenir.",
          "Katılma alacağı, katkı payı alacağı ve değer artış payı gibi talepler dosyanın koşullarına göre gündeme gelebilir.",
        ],
      },
      {
        title: "Boşanma Davası Ne Kadar Sürer?",
        paragraphs: [
          "Anlaşmalı boşanma davaları, belgelerin eksiksiz olması ve tarafların duruşmaya katılması hâlinde daha kısa sürede sonuçlanabilir.",
          "Çekişmeli boşanma davalarında ise kesin bir süre vermek mümkün değildir. Delillerin kapsamı, tanıkların dinlenmesi, bilirkişi incelemeleri, mahkemenin iş yoğunluğu ve kanun yolu başvuruları süreyi etkileyebilir.",
        ],
      },
      {
        title: "Dava Sırasında Dikkat Edilmesi Gerekenler",
        items: [
          "Mahkeme ve tebligat sürelerini kaçırmamak",
          "Hukuka aykırı yöntemlerle delil elde etmemek",
          "Çocukları taraflar arasındaki uyuşmazlığın parçası hâline getirmemek",
          "Sosyal medya paylaşımlarında dikkatli olmak",
          "Mali belgeleri ve önemli yazışmaları düzenli saklamak",
          "Mahkemeye sunulan beyanların açık ve tutarlı olmasına dikkat etmek",
        ],
      },
      {
        title: "Hukuki Destek Neden Önemlidir?",
        paragraphs: [
          "Boşanma davaları hem hukuki hem de duygusal açıdan hassas süreçlerdir. Yanlış veya eksik hazırlanan bir dilekçe; velayet, nafaka, tazminat ve mal paylaşımı gibi önemli hakların kaybedilmesine neden olabilir.",
          "Profesyonel hukuki destek; hakların doğru belirlenmesi, delillerin hukuka uygun biçimde sunulması ve sürecin etkili şekilde yönetilmesi açısından önem taşır.",
        ],
      },
    ],
  },
};

type BlogDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
    return {
      title: "Blog Yazısı Bulunamadı",
    };
  }

  return {
    title: `${post.title} | Demir & Partners Hukuk Bürosu`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
    },
  };
}

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({
    slug,
  }));
}

export default async function BlogDetailPage({
  params,
}: BlogDetailPageProps) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f6f1]">
        <section className="bg-[#071827] pb-20 pt-32 text-white">
          <div className="mx-auto w-full max-w-5xl px-5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#d5a253] transition hover:text-white"
            >
              <ArrowLeft size={18} />
              Blog sayfasına dön
            </Link>

            <div className="mt-10">
              <span className="inline-flex rounded-full border border-[#d5a253]/40 bg-[#d5a253]/10 px-4 py-2 text-sm font-semibold text-[#d5a253]">
                {post.category}
              </span>

              <h1 className="mt-6 max-w-4xl font-serif text-4xl font-bold leading-tight md:text-6xl">
                {post.title}
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
                {post.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-5 text-sm text-white/65">
                <span className="inline-flex items-center gap-2">
                  <Calendar size={17} className="text-[#d5a253]" />
                  {post.date}
                </span>

                <span className="inline-flex items-center gap-2">
                  <User size={17} className="text-[#d5a253]" />
                  {post.author}
                </span>

                <span className="inline-flex items-center gap-2">
                  <Clock size={17} className="text-[#d5a253]" />
                  {post.readTime} okuma
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 lg:grid-cols-[minmax(0,1fr)_310px]">
            <article className="rounded-2xl bg-white p-6 shadow-sm md:p-12">
              <div className="space-y-12">
                {post.sections.map((section) => (
                  <section key={section.title}>
                    <h2 className="font-serif text-3xl font-bold text-[#071827]">
                      {section.title}
                    </h2>

                    <div className="mt-3 h-1 w-16 bg-[#d5a253]" />

                    {section.paragraphs && (
                      <div className="mt-6 space-y-5">
                        {section.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-base leading-8 text-slate-600 md:text-lg"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}

                    {section.items && (
                      <ul className="mt-6 space-y-4">
                        {section.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 leading-7 text-slate-600"
                          >
                            <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#d5a253]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.subsections && (
                      <div className="mt-7 space-y-7">
                        {section.subsections.map((subsection) => (
                          <div
                            key={subsection.title}
                            className="rounded-xl border border-slate-200 bg-[#faf8f3] p-6"
                          >
                            <h3 className="text-xl font-bold text-[#0c2234]">
                              {subsection.title}
                            </h3>

                            <div className="mt-4 space-y-4">
                              {subsection.paragraphs.map((paragraph) => (
                                <p
                                  key={paragraph}
                                  className="leading-8 text-slate-600"
                                >
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-14 rounded-2xl border border-[#d5a253]/30 bg-[#071827] p-7 text-white md:p-9">
                <Scale className="h-10 w-10 text-[#d5a253]" />

                <h2 className="mt-5 font-serif text-3xl font-bold">
                  Boşanma süreciniz için hukuki destek alın
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-white/70">
                  Her boşanma dosyası kendi koşulları içinde değerlendirilmelidir.
                  Haklarınız, talepleriniz ve izlenecek hukuki yol hakkında bilgi
                  almak için bizimle iletişime geçebilirsiniz.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                  <Link
                    href="/randevu"
                    className="rounded-lg bg-[#d5a253] px-6 py-3 font-semibold text-[#071827] transition hover:bg-[#e4b86c]"
                  >
                    Randevu Al
                  </Link>

                  <Link
                    href="/iletisim"
                    className="rounded-lg border border-white/25 px-6 py-3 font-semibold transition hover:border-[#d5a253] hover:text-[#d5a253]"
                  >
                    İletişime Geç
                  </Link>
                </div>
              </div>

              <div className="mt-8 rounded-xl border-l-4 border-[#d5a253] bg-[#faf8f3] p-6">
                <p className="text-sm leading-7 text-slate-600">
                  <strong>Bilgilendirme:</strong> Bu içerik genel bilgilendirme
                  amacıyla hazırlanmıştır ve hukuki danışmanlık niteliğinde
                  değildir. Somut olayınıza ilişkin değerlendirme için bir
                  avukattan profesyonel destek almanız önerilir.
                </p>
              </div>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl bg-[#071827] p-7 text-white">
                <h2 className="font-serif text-2xl font-bold">
                  Hukuki Danışmanlık
                </h2>

                <p className="mt-4 leading-7 text-white/65">
                  Aile hukuku ve boşanma davaları hakkında profesyonel destek
                  almak için randevu oluşturabilirsiniz.
                </p>

                <Link
                  href="/randevu"
                  className="mt-6 block rounded-lg bg-[#d5a253] px-5 py-3 text-center font-semibold text-[#071827] transition hover:bg-[#e4b86c]"
                >
                  Randevu Oluştur
                </Link>
              </div>

              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-[#071827]">
                  Yazı Bilgileri
                </h2>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <span className="text-slate-500">Kategori</span>
                    <span className="font-semibold text-[#071827]">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <span className="text-slate-500">Yazar</span>
                    <span className="text-right font-semibold text-[#071827]">
                      {post.author}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <span className="text-slate-500">Yayın tarihi</span>
                    <span className="text-right font-semibold text-[#071827]">
                      {post.date}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-500">Okuma süresi</span>
                    <span className="font-semibold text-[#071827]">
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#d5a253]/30 bg-[#fffaf0] p-7">
                <h2 className="text-xl font-bold text-[#071827]">
                  İletişim Bilgileri
                </h2>

                <div className="mt-5 space-y-3 text-sm text-slate-600">
                  <a
                    href="tel:+905551234567"
                    className="block transition hover:text-[#d5a253]"
                  >
                    +90 555 123 45 67
                  </a>

                  <a
                    href="mailto:info@demirpartners.av.tr"
                    className="block break-all transition hover:text-[#d5a253]"
                  >
                    info@demirpartners.av.tr
                  </a>

                  <p>Beşiktaş / İstanbul</p>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}