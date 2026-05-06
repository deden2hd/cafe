import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumina Cafe | Kopi Tenang di Tengah Kota",
  description:
    "Website kafe light-mode dengan menu jelas, suasana tempat, fasilitas, servis, FAQ, dan reservasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full scroll-smooth antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
