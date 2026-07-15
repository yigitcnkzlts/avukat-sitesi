"use client";

import { Mail, MapPin, PhoneCall, Send } from "lucide-react";
import { FormEvent, useState } from "react";

const initialState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const { name, phone, email, message: body } = formData;

    if (!name || !phone || !email || !body) {
      setStatus("error");
      setMessage("Lütfen tüm alanları doldurun.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name, 
          phone, 
          email, 
          subject: "Genel İletişim",
          message: body,
          kvkk: true
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Mesaj gönderilemedi.");
      }

      setStatus("success");
      setMessage("Mesajınız başarıyla gönderildi. En kısa sürede dönüş yapacağız.");
      setFormData(initialState);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Bir hata oluştu.");
    }
  };

  return (
    <section id="contact" className="bg-[#08111f] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
            İletişim
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Hukuki danışmanlık için bizimle iletişime geçin.
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-[#d4af37]/10 p-3 text-[#d4af37]">
                <PhoneCall size={20} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Telefon</p>
                <a href="tel:+905551234567" className="mt-1 block text-lg font-semibold">
                  +90 555 123 45 67
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-[#d4af37]/10 p-3 text-[#d4af37]">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">E-posta</p>
                <a href="mailto:info@demirpartners.av.tr" className="mt-1 block text-lg font-semibold">
                  info@demirpartners.av.tr
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-[#d4af37]/10 p-3 text-[#d4af37]">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Adres</p>
                <p className="mt-1 text-lg font-semibold">
                  Levent Mahallesi, Büyükdere Caddesi No:123, Beşiktaş / İstanbul
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/95 p-6 text-[#08111f] shadow-2xl">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">Ad Soyad</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 focus:border-[#d4af37]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Telefon</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 focus:border-[#d4af37]"
                />
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold">E-posta</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 focus:border-[#d4af37]"
              />
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold">Mesaj</label>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 focus:border-[#d4af37]"
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#08111f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#14243d] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? "Gönderiliyor..." : "Mesaj Gönder"}
              <Send size={16} />
            </button>
            {message ? (
              <p
                className={`mt-4 text-sm ${
                  status === "success" ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {message}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
