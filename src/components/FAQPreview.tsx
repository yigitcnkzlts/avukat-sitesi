"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "Avukata ne zaman danışmalıyım?",
    answer: "Hukuki bir sorunla karşılaştığınızda, bir sözleşme imzalamadan önce veya haklarınızdan emin olmadığınız her durumda avukata danışmanız önerilir.",
  },
  {
    question: "İlk görüşme ücretsiz mi?",
    answer: "Evet, ilk danışma görüşmemiz ücretsizdir. Bu görüşmede durumunuzu değerlendirip size en uygun çözüm önerisini sunuyoruz.",
  },
  {
    question: "Hangi hukuk alanlarında hizmet veriyorsunuz?",
    answer: "Aile, ceza, iş, ticaret, gayrimenkul, miras, icra-iflas, idare, tüketici ve bilişim hukuku alanlarında hizmet vermekteyiz.",
  },
];

export default function FAQPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f6efe3] py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6a2b]">
            Sık Sorulan Sorular
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#08111f] sm:text-4xl">
            Merak Edilenler
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#e4d4b0] bg-white overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left transition hover:bg-slate-50"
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
                <div className="border-t border-[#e4d4b0] px-6 py-4">
                  <p className="text-sm leading-7 text-slate-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/sik-sorulan-sorular"
            className="inline-flex rounded-full border border-[#d4af37] px-6 py-3 text-sm font-semibold text-[#08111f] transition hover:bg-[#d4af37] hover:text-white"
          >
            Tüm Soruları Gör
          </Link>
        </div>
      </div>
    </section>
  );
}
