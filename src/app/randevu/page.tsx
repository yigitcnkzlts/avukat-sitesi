"use client";

import { FormEvent, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Send, Calendar, Clock } from "lucide-react";

const initialState = {
  name: "",
  phone: "",
  email: "",
  practiceArea: "",
  preferredDate: "",
  preferredTime: "",
  meetingType: "office",
  description: "",
  kvkk: false,
};

export default function RandevuPage() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    if (!formData.name || !formData.phone || !formData.email || !formData.practiceArea || 
        !formData.preferredDate || !formData.preferredTime || !formData.kvkk) {
      setStatus("error");
      setMessage("Lütfen tüm zorunlu alanları doldurun ve KVKK onayı verin.");
      return;
    }

    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Randevu talebi gönderilemedi.");
      }

      setStatus("success");
      setMessage(data.message || "Randevu talebiniz başarıyla alındı. En kısa sürede size dönüş yapacağız.");
      setFormData(initialState);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Bir hata oluştu.");
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-[#08111f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Randevu Al
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Online randevu formu ile hızlıca randevunuzu oluşturun
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-[#08111f]">Randevu Bilgileri</h2>
              <p className="mt-2 text-sm text-slate-600">
                Lütfen aşağıdaki formu eksiksiz doldurun. Size en kısa sürede dönüş yapacağız.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#08111f]">
                    Ad Soyad <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#d4af37]"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#08111f]">
                    Telefon <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="05XXXXXXXXX"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#d4af37]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#08111f]">
                  E-posta <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#d4af37]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#08111f]">
                  Uzmanlık Alanı <span className="text-red-500">*</span>
                </label>
                <select
                  name="practiceArea"
                  value={formData.practiceArea}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#d4af37]"
                  required
                >
                  <option value="">Seçiniz</option>
                  <option value="Aile Hukuku">Aile Hukuku</option>
                  <option value="Ceza Hukuku">Ceza Hukuku</option>
                  <option value="İş Hukuku">İş Hukuku</option>
                  <option value="Gayrimenkul Hukuku">Gayrimenkul Hukuku</option>
                  <option value="Ticaret Hukuku">Ticaret Hukuku</option>
                  <option value="İcra ve İflas Hukuku">İcra ve İflas Hukuku</option>
                  <option value="Miras Hukuku">Miras Hukuku</option>
                  <option value="İdare Hukuku">İdare Hukuku</option>
                  <option value="Tüketici Hukuku">Tüketici Hukuku</option>
                  <option value="Bilişim Hukuku">Bilişim Hukuku</option>
                </select>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#08111f]">
                    <Calendar className="mb-1 inline h-4 w-4" /> Tercih Edilen Tarih <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#d4af37]"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#08111f]">
                    <Clock className="mb-1 inline h-4 w-4" /> Tercih Edilen Saat <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#d4af37]"
                    required
                  >
                    <option value="">Seçiniz</option>
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="12:00">12:00</option>
                    <option value="13:00">13:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                    <option value="17:00">17:00</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#08111f]">
                  Görüşme Türü <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-4">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="meetingType"
                      value="office"
                      checked={formData.meetingType === "office"}
                      onChange={handleChange}
                      className="h-4 w-4 accent-[#d4af37]"
                    />
                    <span className="text-sm">Ofis Görüşmesi</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="meetingType"
                      value="online"
                      checked={formData.meetingType === "online"}
                      onChange={handleChange}
                      className="h-4 w-4 accent-[#d4af37]"
                    />
                    <span className="text-sm">Online Görüşme</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#08111f]">
                  Açıklama (Opsiyonel)
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Görüşmek istediğiniz konu hakkında kısa bilgi verebilirsiniz..."
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#d4af37]"
                />
              </div>

              <div className="rounded-2xl border border-slate-300 bg-white p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    name="kvkk"
                    checked={formData.kvkk}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 accent-[#d4af37]"
                    required
                  />
                  <span className="text-sm leading-6 text-slate-600">
                    <span className="text-red-500">*</span> Kişisel verilerimin{" "}
                    <a href="/kvkk" className="font-medium text-[#d4af37] hover:underline">
                      KVKK kapsamında
                    </a>{" "}
                    işlenmesini kabul ediyorum.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 font-semibold text-[#08111f] transition hover:bg-[#e8c871] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? "Gönderiliyor..." : "Randevu Talebi Gönder"}
                <Send size={18} />
              </button>

              {message && (
                <div
                  className={`rounded-2xl p-4 text-sm ${
                    status === "success"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
