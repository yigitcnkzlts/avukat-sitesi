import { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Gizlilik Politikası | Demir & Partners Hukuk Bürosu",
  description: "Müvekkil bilgileri ve veri işleme süreçleri hakkında açıklama.",
};

export default function GizlilikPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <section className="bg-[#f6efe3] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <PageHeader eyebrow="Gizlilik Politikası" title="Kişisel verilerinizin güvenliği bizim için önemlidir" description="Topladığımız verilerin nasıl işlendiğini ve korunduğunu açıklıyoruz." />
          <div className="mt-16 rounded-4xl border border-[#e4d4b0] bg-white p-8 shadow-sm text-base leading-8 text-slate-700">
            <p>Bu web sitesi üzerinden paylaştığınız ad, e-posta, telefon ve iletişim talepleriniz yalnızca hukuki danışmanlık ve randevu süreçlerinin yürütülmesi amacıyla kullanılmaktadır.</p>
            <p className="mt-4">Paylaştığınız bilgiler üçüncü şahıslarla paylaşılmaz, yasal yükümlülükler dışında saklanmaz ve güvenli şekilde korunur.</p>
            <p className="mt-4">İletişim formu veya e-posta yoluyla gönderilen bilgiler, yalnızca ilgili hizmetin sunulması amacıyla değerlendirilir.</p>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
