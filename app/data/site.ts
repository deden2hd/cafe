import { Bike, Music2, PlugZap, Wifi } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const cafeInfo = {
  name: "Lumina Cafe",
  tagline: "Kopi tenang di tengah kota",
  address: "Jl. Sore Tenang No. 18, Jakarta",
  hours: "Senin - Minggu, 08.00 - 22.00",
  whatsapp: "+62 812 3456 7890",
  email: "hello@luminacafe.id",
  instagram: "@luminacafe.id",
  instagramUrl: "https://www.instagram.com/luminacafe.id",
  reservationUrl: "https://wa.me/6281234567890",
};

export const facilities: Array<{
  icon: LucideIcon;
  title: string;
  text: string;
}> = [
  {
    icon: Wifi,
    title: "Wi-Fi stabil",
    text: "Cukup cepat untuk kerja ringan, kelas online, dan unggah konten.",
  },
  {
    icon: PlugZap,
    title: "Colokan dekat meja",
    text: "Meja kerja dibuat praktis, bukan sekadar cantik untuk foto.",
  },
  {
    icon: Music2,
    title: "Musik tidak berisik",
    text: "Playlist lembut agar obrolan tetap enak dan kepala tetap ringan.",
  },
  {
    icon: Bike,
    title: "Parkir mudah",
    text: "Area singgah singkat tersedia untuk motor, sepeda, dan ride-hailing.",
  },
];

export const featuredFacilities = facilities.slice(0, 3);

export const faqs = [
  {
    question: "Apakah cocok untuk kerja laptop?",
    answer:
      "Cocok. Area dekat jendela punya meja lebih lebar, colokan, dan cahaya yang nyaman.",
  },
  {
    question: "Ada menu non-kopi?",
    answer:
      "Ada matcha, cokelat, teh buah, mocktail ringan, dan beberapa pastry harian.",
  },
  {
    question: "Bisa reservasi meja?",
    answer:
      "Bisa untuk 4 orang atau lebih lewat WhatsApp, terutama sore dan akhir pekan.",
  },
];
