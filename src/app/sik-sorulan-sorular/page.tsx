"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Avukata ne zaman danışmalıyım?",
    answer: "Hukuki bir sorunla karşılaştığınızda, bir sözleşme imzalamadan önce veya haklarınızdan emin olmadığınız her durumda avukata danışmanız önerilir. Erken danışmanlık, potansiyel sorunları önlemeye yardımcı olur.",
  },
  {
    question: "İlk görüşme ücretsiz mi?",
    answer: "Evet, ilk danışma görüşmemiz ücretsizdir. Bu görüşmede durumunuzu değerlendirip size en uygun çözüm önerisini sunuyoruz.",
  },
  {
    question: "Hangi hukuk alanlarında hizmet veriyorsunuz?",
    answer: "Aile, ceza, iş, ticaret, gayrimenkul, miras, icra-iflas, idare, tüketici ve bilişim hukuku alanlarında kapsamlı hukuki danışmanlık ve dava takibi hizmeti vermekteyiz.",
  },
  {
    question: "Avukat ücretleri nasıl belirleniyor?",
    answer: "Avukat ücretleri, davanın karmaşıklığı, iş yükü ve gereken süreye göre belirlenir. İlk görüşmede size net bir fiyat teklifi sunuyoruz.",
  },
  {
    question: "Davanın süresi ne kadar?",
    answer: "Dava süreleri, davanın türüne, karmaşıklığına ve mahkemenin iş yüküne göre değişir. Anlaşmalı davalar daha kısa, çekişmeli davalar daha uzun sürebilir.",
  },
  {
    question: "Online görüşme yapabiliyor musunuz?",
    answer: "Evet, müvekkillerimize online görüşme imkanı sunuyoruz. Video konferans yoluyla hukuki danışmanlık hizmeti verebiliyoruz.",
  },
  {
    question: "Gizlilik garantisi var mı?",
    answer: "Evet, avukat-müvekkil ilişkisi gereği tüm görüşmeleriniz ve bilgileriniz tam gizlilik içinde saklanır. Bu yasal bir zorunluluktur.",
  },
  {
    question: "Acil durumlarda size nasıl ulaşabilirim?",
    answer: "Acil durumlar için 7/24 erişilebilir telefon hattımız ve WhatsApp iletişim hattımız bulunmaktadır. Acil hukuki ihtiyaçlarınızda bize anında ulaşabilirsiniz.",
  },
  {
    question: "Dava kaybedilirse ne olur?",
    answer: "Dava kaybedilmesi durumunda karşı tarafın vekalet ücretini ödemeniz gerekebilir. Ancak her dava başında size olası riskleri ve senaryoları detaylı şekilde anlatırız.",
  },
  {
    question: "Vekaletname nasıl verilir?",
    answer: "Vekaletname noterde düzenlenir. Biz size yardımcı oluruz ve gerekli belgelerle birlikte notere gidilir. Noter huzurunda vekaletname imzalanır.",
  },
  {
    question: "Yurtdışından dava açabilir miyim?",
    answer: "Evet, yurtdışında olsanız bile Türkiye'de dava açabilirsiniz. Vekaletnameyi konsoloslukta düzenleyebilir veya dijital yöntemlerle işlem yapabilirsiniz.",
  },
  {
    question: "Dava sürecinde neler yapmalıyım?",
    answer: "Dava sürecinde tüm belgeleri avukatınızla paylaşmalı, duruşmalara katılmalı ve avukatınızın taleplerini zamanında yerine getirmelisiniz.",
  },
];

export default function SSPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-[#08111f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Sık Sorulan Sorular
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Hukuki süreçler hakkında merak edilenler
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left transition hover:bg-slate-100"
                >
                  <span className="font-semibold text-[#08111f]">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#d4af37] transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="border-t border-slate-200 px-6 py-4">
                    <p className="text-sm leading-7 text-slate-600">{faq.answer}</p>
                  </div>
                )}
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
