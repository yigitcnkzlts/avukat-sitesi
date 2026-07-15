import { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import PracticeAreas from "@/components/PracticeAreas";
import Features from "@/components/Features";

export const metadata: Metadata = {
  title: "Uzmanlık Alanları | Demir & Partners Hukuk Bürosu",
  description: "Aile hukuku, ceza hukuku, iş hukuku, ticaret hukuku ve diğer alanlarda uzman danışmanlık hizmetleri.",
};

export default function UzmanlikAlanlariPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-[#08111f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Uzmanlık Alanları
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Farklı hukuk dallarında profesyonel danışmanlık ve temsil hizmeti
            </p>
          </div>
        </div>
      </section>

      <PracticeAreas />
      <Features />
      
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
