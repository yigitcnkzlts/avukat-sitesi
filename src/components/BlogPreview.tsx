import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

const posts = [
  {
    slug: "bosanma-davasi-sureci",
    title: "Boşanma Davası Süreci Nasıl İlerler?",
    excerpt: "Boşanma davası açmadan önce bilmeniz gereken tüm detaylar ve süreç hakkında kapsamlı bilgiler.",
    date: "15 Temmuz 2026",
    category: "Aile Hukuku",
  },
  {
    slug: "ise-iade-davasi",
    title: "İşe İade Davasında Bilinmesi Gerekenler",
    description: "İş akdinin feshi ve işe iade davası sürecinde dikkat edilmesi gereken önemli noktalar.",
    date: "10 Temmuz 2026",
    category: "İş Hukuku",
  },
  {
    slug: "kira-uyusmazliklari",
    title: "Kira Uyuşmazlıklarında Yeni Düzenlemeler",
    excerpt: "2026 yılında yürürlüğe giren yeni kira hukuku düzenlemeleri ve uygulamada dikkat edilecek hususlar.",
    date: "5 Temmuz 2026",
    category: "Gayrimenkul Hukuku",
  },
];

export default function BlogPreview() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6a2b]">
              Blog
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#08111f] sm:text-4xl">
              Son Yazılarımız
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden text-sm font-medium text-[#d4af37] transition hover:text-[#8b6a2b] sm:block"
          >
            Tümünü Gör →
          </Link>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:shadow-lg"
            >
              <div className="mb-3 inline-flex rounded-full bg-[#d4af37]/10 px-3 py-1 text-xs font-medium text-[#8b6a2b]">
                {post.category}
              </div>
              <h3 className="text-xl font-semibold text-[#08111f] group-hover:text-[#d4af37]">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {post.excerpt || post.description}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Calendar size={14} />
                  {post.date}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#d4af37] transition hover:gap-2"
                >
                  Devamını Oku
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/blog"
            className="inline-flex rounded-full border border-[#d4af37] bg-[#d4af37] px-6 py-3 text-sm font-semibold text-[#08111f] transition hover:bg-[#e8c871]"
          >
            Tüm Yazıları Gör
          </Link>
        </div>
      </div>
    </section>
  );
}
