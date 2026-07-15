import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Blog | Demir & Partners Hukuk Bürosu",
  description: "Hukuk alanında güncel makaleler, analizler ve bilgilendirici içerikler.",
};

const posts = [
  {
    slug: "bosanma-davasi-sureci",
    title: "Boşanma Davası Süreci Nasıl İlerler?",
    excerpt: "Boşanma davası açmadan önce bilmeniz gereken tüm detaylar ve süreç hakkında kapsamlı bilgiler. Gerekli belgeler, süre ve maliyetler hakkında bilgi edinin.",
    date: "15 Temmuz 2026",
    category: "Aile Hukuku",
    readTime: "8 dakika",
  },
  {
    slug: "ise-iade-davasi",
    title: "İşe İade Davasında Bilinmesi Gerekenler",
    excerpt: "İş akdinin feshi ve işe iade davası sürecinde dikkat edilmesi gereken önemli noktalar. İşveren ve işçi hakları hakkında detaylı bilgi.",
    date: "10 Temmuz 2026",
    category: "İş Hukuku",
    readTime: "6 dakika",
  },
  {
    slug: "kira-uyusmazliklari",
    title: "Kira Uyuşmazlıklarında Yeni Düzenlemeler",
    excerpt: "2026 yılında yürürlüğe giren yeni kira hukuku düzenlemeleri ve uygulamada dikkat edilecek hususlar. Kiracı ve ev sahibi hakları.",
    date: "5 Temmuz 2026",
    category: "Gayrimenkul Hukuku",
    readTime: "10 dakika",
  },
  {
    slug: "miras-paylasimi",
    title: "Miras Paylaşımında Dikkat Edilmesi Gerekenler",
    excerpt: "Miras hukuku kapsamında yasal mirasçılar, saklı pay, vasiyetname ve miras paylaşımı süreci hakkında bilmeniz gerekenler.",
    date: "1 Temmuz 2026",
    category: "Miras Hukuku",
    readTime: "12 dakika",
  },
  {
    slug: "ticari-sozlesmeler",
    title: "Ticari Sözleşmelerde Risk Yönetimi",
    excerpt: "Ticari sözleşme hazırlarken dikkat edilmesi gereken hususlar ve risk yönetimi stratejileri. Şirketinizi hukuki risklerden koruyun.",
    date: "25 Haziran 2026",
    category: "Ticaret Hukuku",
    readTime: "15 dakika",
  },
  {
    slug: "ceza-muhakemesi-sureci",
    title: "Ceza Muhakemesi Süreci ve Haklar",
    excerpt: "Ceza davası sürecinde şüpheli ve sanık hakları, savunma yöntemleri ve süreç yönetimi hakkında kapsamlı rehber.",
    date: "20 Haziran 2026",
    category: "Ceza Hukuku",
    readTime: "14 dakika",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-[#08111f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Blog
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Hukuk alanında güncel makaleler ve bilgilendirici içerikler
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <article
                key={index}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:shadow-lg"
              >
                <div className="mb-3 inline-flex rounded-full bg-[#d4af37]/10 px-3 py-1 text-xs font-medium text-[#8b6a2b]">
                  {post.category}
                </div>
                <h2 className="text-xl font-semibold text-[#08111f] group-hover:text-[#d4af37]">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <span className="text-xs text-slate-500">{post.readTime}</span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#d4af37] transition hover:gap-2"
                >
                  Devamını Oku
                  <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
