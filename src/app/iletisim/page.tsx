import { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Mail, Phone, MapPin, Clock3 } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "İletişim | Demir & Partners Hukuk Bürosu",
  description: "Hukuki danışmanlık ve randevu talepleri için iletişim bilgilerimiz.",
};

export default function IletisimPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <section className="bg-[#f6efe3] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHeader eyebrow="İletişim" title="Sizinle konuşmak ve yardım etmek için buradayız" description="İhtiyacınız olan hukuki destek için bizimle iletişime geçebilir, randevu talebinde bulunabilirsiniz." />
          <div className="mt-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-4">
              <div className="rounded-4xl border border-[#e4d4b0] bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-semibold text-[#08111f]">İletişim Bilgileri</h2>
                <div className="mt-6 space-y-4 text-slate-600">
                  <div className="flex items-start gap-3"><Mail className="mt-1 h-5 w-5 text-[#d4af37]" /><div><p className="font-semibold text-[#08111f]">E-Posta</p><a href="mailto:info@demirpartners.av.tr" className="text-sm">info@demirpartners.av.tr</a></div></div>
                  <div className="flex items-start gap-3"><Phone className="mt-1 h-5 w-5 text-[#d4af37]" /><div><p className="font-semibold text-[#08111f]">Telefon</p><a href="tel:+902123456789" className="text-sm">+90 212 345 67 89</a></div></div>
                  <div className="flex items-start gap-3"><MapPin className="mt-1 h-5 w-5 text-[#d4af37]" /><div><p className="font-semibold text-[#08111f]">Adres</p><p className="text-sm">Levent, İstanbul</p></div></div>
                  <div className="flex items-start gap-3"><Clock3 className="mt-1 h-5 w-5 text-[#d4af37]" /><div><p className="font-semibold text-[#08111f]">Çalışma Saatleri</p><p className="text-sm">Pzt-Cum: 09:00 - 18:00</p></div></div>
                </div>
              </div>
              <div className="rounded-4xl border border-[#e4d4b0] bg-[#08111f] p-8 text-white">
                <h3 className="text-xl font-semibold">Acil durumlarda hızlı yardım</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">WhatsApp üzerinden kısa mesajla da ulaşabilirsiniz. Hızlı dönüş sağlamaya çalışırız.</p>
                <Link href="https://wa.me/905000000000?text=Merhaba%20hukuki%20destek%20ihtiyac%C4%B1m%20var" className="mt-6 inline-flex rounded-full bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#08111f]">WhatsApp ile ulaşın</Link>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
