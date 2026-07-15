import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-[#f6efe3] py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="overflow-hidden rounded-4xl border border-[#e4d4b0] shadow-xl">
          <Image
            src="/images/hero-lawyer.jpg"
            alt="Avukat ve hukuk bürosu"
            width={700}
            height={900}
            className="h-[500px] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8b6a2b]">
            Hakkımızda
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#08111f] sm:text-4xl">
            Ben kimim? Hukukta hakkınızı korumak için yanınızdayım.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            Ben Av. Deniz Aydın. 15 yılı aşkın süredir aile hukuku, ceza hukuku, iş hukuku ve ticaret hukuku alanlarında danışmanlık ve dava temsil hizmeti veriyorum. Müşterilerime yalnızca hukuki çözüm değil, aynı zamanda güven veren bir süreç deneyimi sunuyorum.
          </p>
          <ul className="mt-8 space-y-3 text-sm leading-7 text-slate-700">
            <li>• Her davada somut ve gerçekçi strateji geliştiririm.</li>
            <li>• Süreç boyunca sizi detaylı şekilde bilgilendiririm.</li>
            <li>• Hukuki süreçleri anlaşılır hale getirip, doğru kararlar almanızı sağlarım.</li>
          </ul>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e4d4b0] bg-white p-5">
              <p className="text-lg font-semibold text-[#08111f]">Şeffaf Danışmanlık</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Süreç boyunca tüm seçenekleri açıkça anlatır, güvenli adımlar atmanızı sağlarım.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e4d4b0] bg-white p-5">
              <p className="text-lg font-semibold text-[#08111f]">Özelleştirilmiş Strateji</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Her dava için size özel çözüm planı hazırlayarak güçlü bir savunma kurarım.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
