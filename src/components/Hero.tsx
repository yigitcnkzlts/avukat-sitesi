import Link from "next/link";
import { ArrowRight, MessageCircleMore } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-[#08111f]">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-law-office.png')" }}
      />
      <div className="absolute inset-0 bg-linear-to-br from-[#08111f]/95 via-[#08111f]/85 to-[#08111f]/75" />
      
      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#d4af37]/10 px-4 py-2 text-sm font-medium text-[#f3d79b]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d4af37]" />
            Demir & Partners Hukuk Bürosu
          </div>
          
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Hukuki Sorunlarınızda Güvenilir Çözüm Ortağınız
          </h1>
          
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Bireysel ve kurumsal müvekkillerimize güvenilir, şeffaf ve çözüm odaklı hukuki danışmanlık sunuyoruz.
          </p>
          
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/randevu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 text-sm font-semibold text-[#08111f] transition hover:bg-[#e8c871]"
            >
              Randevu Al
              <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/905551234567?text=Merhaba%2C%20hukuki%20dan%C4%B1%C5%9Fmanl%C4%B1k%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <MessageCircleMore size={18} />
              WhatsApp ile İletişim
            </a>
          </div>
          
          <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-8 text-sm text-slate-300">
            <div>
              <p className="text-2xl font-semibold text-white">20+</p>
              <p>Yıl deneyim</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">24/7</p>
              <p>İletişim desteği</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">1000+</p>
              <p>Başarılı dava</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
