"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const initialState = {
  name: "",
  phone: "",
  email: "",
  message: "",
  website: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const { name, phone, email, message: body, website } = formData;
    if (!name || !phone || !email || !body) {
      setStatus("error");
      setMessage("Lütfen zorunlu alanları doldurun.");
      return;
    }

    if (website) {
      setStatus("error");
      setMessage("Geçersiz istek.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, message: body }),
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
    <form onSubmit={handleSubmit} className="rounded-4xl border border-[#e4d4b0] bg-white p-8 shadow-sm">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#08111f]">Ad Soyad</label>
          <input name="name" value={formData.name} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#d4af37]" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#08111f]">Telefon</label>
          <input name="phone" value={formData.phone} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#d4af37]" />
        </div>
      </div>
      <div className="mt-5">
        <label className="mb-2 block text-sm font-semibold text-[#08111f]">E-posta</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#d4af37]" />
      </div>
      <div className="mt-5">
        <label className="mb-2 block text-sm font-semibold text-[#08111f]">Mesaj</label>
        <textarea name="message" rows={5} value={formData.message} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#d4af37]" />
      </div>
      <div className="hidden">
        <input name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={status === "loading"} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#08111f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#14243d] disabled:cursor-not-allowed disabled:opacity-70">
        {status === "loading" ? "Gönderiliyor..." : "Mesaj Gönder"}
        <Send size={16} />
      </button>
      {message ? <p className={`mt-4 text-sm ${status === "success" ? "text-emerald-600" : "text-red-600"}`}>{message}</p> : null}
    </form>
  );
}
