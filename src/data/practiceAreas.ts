import {
  BriefcaseBusiness,
  Building2,
  Gavel,
  HandHeart,
  Landmark,
  Laptop2,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";

export type PracticeArea = {
  title: string;
  description: string;
  icon: typeof Scale;
};

export const practiceAreas: PracticeArea[] = [
  {
    title: "Aile Hukuku",
    description: "Boşanma, velayet, nafaka ve aile içi uyuşmazlıklarda güçlü ve insani yaklaşım.",
    icon: HandHeart,
  },
  {
    title: "Ceza Hukuku",
    description: "Soruşturma ve dava süreçlerinde etkili savunma stratejileri geliştiririm.",
    icon: Gavel,
  },
  {
    title: "İş Hukuku",
    description: "İş sözleşmeleri, ihbar, kıdem ve iş güvencesi konularında uzman danışmanlık sağlarım.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Gayrimenkul Hukuku",
    description: "Tapu, kira, kat mülkiyeti ve taşınmaz uyuşmazlıklarında hukuki destek sunarım.",
    icon: Building2,
  },
  {
    title: "Ticaret Hukuku",
    description: "Şirket ve ticari sözleşme süreçlerinde hukuki riskleri azaltacak çözüm önerileri sunarım.",
    icon: Landmark,
  },
  {
    title: "Icra ve İflas Hukuku",
    description: "İcra takibi ve iflas süreçlerinde etkili temsil hizmeti veririm.",
    icon: Scale,
  },
  {
    title: "Miras Hukuku",
    description: "Miras paylaşımı ve mirasçılık uyuşmazlıklarında destek sunarım.",
    icon: Users,
  },
  {
    title: "İdare Hukuku",
    description: "İdari işlemler, itiraz ve dava süreçlerinde etkili temsil hizmeti veririm.",
    icon: ShieldCheck,
  },
  {
    title: "Tüketici Hukuku",
    description: "Tüketici hakları ve sözleşme uyuşmazlıklarında yardımcı oluruz.",
    icon: ShoppingBag,
  },
  {
    title: "Bilişim Hukuku",
    description: "Sözleşmeler, veri güvenliği ve dijital uyuşmazlıklar konusunda destek veririm.",
    icon: Laptop2,
  },
];
