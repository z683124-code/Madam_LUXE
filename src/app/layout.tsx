import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MADAM LUXE | Premium Showroom & Katalog",
  description: "Eksklyuziv ayollar kiyimlari va aksessuarlar katalogi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className="scroll-smooth">
      <body className="antialiased bg-[#F5EBE1] text-[#121212]">
        {children}
      </body>
    </html>
  );
}