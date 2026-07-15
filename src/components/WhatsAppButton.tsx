import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const message = encodeURIComponent("Merhaba, hukuki danışmanlık hakkında bilgi almak istiyorum.");

  return (
    <Link
      href={`https://wa.me/905551234567?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105"
      aria-label="WhatsApp ile iletişim"
    >
      <MessageCircle size={26} />
    </Link>
  );
}
