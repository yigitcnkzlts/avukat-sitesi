import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ayşe Y.",
    role: "Boşanma Davası Müvekkili",
    content: "Boşanma davamda Av. Zeynep Kaya'nın profesyonel desteği sayesinde haklarımı en iyi şekilde koruyabildim. Çok teşekkür ederim.",
    rating: 5,
  },
  {
    name: "Mehmet K.",
    role: "İş Hukuku Müvekkili",
    content: "İşe iade davamda Av. Mehmet Arslan ile çalıştım. Süreç boyunca her adımda bilgilendirildim ve davayı kazandık.",
    rating: 5,
  },
  {
    name: "Fatma S.",
    role: "Miras Hukuku Müvekkili",
    content: "Miras paylaşımı konusunda yaşadığımız sorunu çok hızlı ve adil bir şekilde çözdüler. Kesinlikle tavsiye ederim.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#08111f] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
            Müvekkil Yorumları
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Müvekkillerimiz Ne Diyor?
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} fill="#d4af37" className="text-[#d4af37]" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{testimonial.content}</p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-slate-400">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
