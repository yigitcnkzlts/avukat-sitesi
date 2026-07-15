import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import TrustFeatures from "@/components/TrustFeatures";
import PracticeAreas from "@/components/PracticeAreas";
import AboutPreview from "@/components/AboutPreview";
import LawyersPreview from "@/components/LawyersPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";
import Testimonials from "@/components/Testimonials";
import BlogPreview from "@/components/BlogPreview";
import FAQPreview from "@/components/FAQPreview";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Demir & Partners Hukuk Bürosu | Güvenilir Hukuki Danışmanlık",
  description: "Bireysel ve kurumsal müvekkillerimize güvenilir, şeffaf ve çözüm odaklı hukuki danışmanlık sunuyoruz. 20 yıllık deneyim.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <TrustFeatures />
      <PracticeAreas />
      <AboutPreview />
      <LawyersPreview />
      <WhyChooseUs />
      <WorkProcess />
      <Testimonials />
      <BlogPreview />
      <FAQPreview />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
