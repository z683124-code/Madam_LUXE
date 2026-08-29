"use client";

import React, { useState, useMemo, useEffect } from "react";

// Tiplar to'g'ridan-to'g'ri shu yerda (Hech qanday import shart emas)
type CategoryType = "all" | "kiyim" | "koylak" | "oyoqkiyim" | "sumka";

interface Product {
  id: number;
  title: string;
  category: "kiyim" | "koylak" | "oyoqkiyim" | "sumka";
  categoryName: string;
  image: string;
}

const ITEMS_PER_PAGE = 16;

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<CategoryType>("all");
  const [search, setSearch] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(ITEMS_PER_PAGE);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // 3720 ta ma'lumot (Keyinchalik API kelganda shu yerga ulanadi)
  useEffect(() => {
    const categories: ("kiyim" | "koylak" | "oyoqkiyim" | "sumka")[] = ["kiyim", "koylak", "oyoqkiyim", "sumka"];
    const catNames = ["Kiyim", "Ko'ylak", "Oyoq kiyim", "Sumka"];

    const mockData: Product[] = Array.from({ length: 3720 }, (_, i) => {
      const index = i % 4;
      return {
        id: i + 1,
        title: `Madam Luxe Model #${i + 1}`,
        category: categories[index],
        categoryName: catNames[index],
        image: `https://picsum.photos/seed/${i + 12}/600/800`,
      };
    });

    setProducts(mockData);
    setLoading(false);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCat = category === "all" || item.category === category;
      const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, category, search]);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [category, search]);

  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const loadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EBE1] text-[#121212] font-sans">
      
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-40 bg-[#F5EBE1]/90 backdrop-blur-md border-b border-[#DAC9B9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 border-2 border-[#121212] rounded-full flex items-center justify-center font-serif text-xl font-bold">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-[0.25em] leading-tight">MADAM LUXE</span>
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#6E675F] font-medium">Boutique & Showroom</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Telegram Kanal */}
            <a href="https://t.me/madam_luxe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 text-xs uppercase tracking-wider border border-[#DAC9B9] hover:border-[#121212] transition rounded-full">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .37z"/></svg>
              <span className="hidden md:inline">TG Kanal</span>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/madam_luxe_?igsi=MWs0M3Q5ZW9qd2xmMA==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 text-xs uppercase tracking-wider border border-[#DAC9B9] hover:border-[#121212] transition rounded-full">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              <span className="hidden md:inline">Instagram</span>
            </a>

            {/* Telegram Admin */}
            <a href="https://t.me/shkrzd17" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 text-xs uppercase tracking-wider border border-[#DAC9B9] hover:border-[#121212] transition rounded-full">
              <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
              <span className="hidden md:inline">Admin</span>
            </a>

            {/* Lokatsiya */}
            <a href="https://maps.app.goo.gl/PdgUvkFruoSa1tHz5?g_st=ac" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3.5 py-2 text-xs uppercase tracking-wider bg-[#121212] text-[#F5EBE1] hover:opacity-90 transition rounded-full">
              <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>Lokatsiya</span>
            </a>
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="py-14 sm:py-18 px-4 text-center border-b border-[#DAC9B9]/60 bg-gradient-to-b from-transparent to-[#ECE0D4]/30">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.35em] text-[#6E675F] font-semibold">Eksklyuziv Showroom</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-wide text-[#121212]">
            Nafosat va Lyuks Kolleksiya
          </h1>
          <p className="text-[#6E675F] text-xs sm:text-sm max-w-xl mx-auto italic">
            *Sayt faqat ko'rgazma va tanishish maqsadida yaratilgan (3,700+ to'plam).
          </p>
        </div>
      </section>

      {/* ================= FILTR VA QIDIRUV ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-[#DAC9B9] pb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "Barchasi" },
              { key: "kiyim", label: "Kiyimlar" },
              { key: "koylak", label: "Ko'ylaklar" },
              { key: "oyoqkiyim", label: "Oyoq kiyimlar" },
              { key: "sumka", label: "Sumkalar" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setCategory(tab.key as CategoryType)}
                className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-medium border transition duration-300 ${
                  category === tab.key
                    ? "bg-[#121212] text-[#F5EBE1] border-[#121212]"
                    : "bg-transparent text-[#121212] border-[#DAC9B9] hover:border-[#121212]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <svg className="w-4 h-4 text-[#6E675F] absolute left-3.5 top-1/2 -translate-y-1/2 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Mahsulot qidirish..."
              className="w-full pl-10 pr-4 py-2 text-xs bg-[#ECE0D4]/60 border border-[#DAC9B9] text-[#121212] placeholder-[#6E675F] focus:outline-none focus:border-[#121212] transition"
            />
          </div>
        </div>
      </section>

      {/* ================= KATALOG ================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-grow w-full">
        {loading ? (
          <div className="text-center py-20 text-[#6E675F] text-xs tracking-widest uppercase">
            Katalog yuklanmoqda...
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-serif text-xl tracking-wide">Mos mahsulot topilmadi</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayedProducts.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedProduct(item)}
                  className="group bg-[#F5EBE1] border border-[#DAC9B9] hover:border-[#121212] transition duration-500 flex flex-col cursor-pointer"
                >
                  <div className="relative overflow-hidden aspect-[3/4] bg-[#ECE0D4]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover filter grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-[#121212]/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                      <span className="bg-[#F5EBE1]/90 text-[#121212] text-[10px] uppercase tracking-widest px-3.5 py-1.5 border border-[#121212]">
                        Ko'rish
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-[#6E675F] font-medium block mb-1">
                        {item.categoryName}
                      </span>
                      <h3 className="font-serif text-base font-medium tracking-wide text-[#121212]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#DAC9B9]/60 flex items-center justify-between text-[10px] text-[#6E675F] italic">
                      <span>Showroom #{item.id}</span>
                      <span className="font-serif tracking-widest text-[#121212] font-semibold">LUXE</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {visibleCount < filteredProducts.length && (
              <div className="text-center pt-10 pb-4">
                <button
                  onClick={loadMore}
                  className="px-8 py-3 border border-[#121212] bg-transparent hover:bg-[#121212] hover:text-[#F5EBE1] text-xs uppercase tracking-[0.25em] transition duration-300"
                >
                  Yana yuklash (+{ITEMS_PER_PAGE})
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* ================= LOKATSIYA VA ALOQA ================= */}
      <section id="location" className="border-t border-[#DAC9B9] bg-[#ECE0D4]/40 py-12 px-4 sm:px-6 lg:px-8 mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 space-y-3">
            <a href="https://t.me/madam_luxe" target="_blank" rel="noopener noreferrer" className="p-4 bg-[#F5EBE1] border border-[#DAC9B9] hover:border-[#121212] transition flex items-center justify-between">
              <div>
                <h4 className="font-serif text-sm font-semibold">Telegram Kanal</h4>
                <p className="text-xs text-[#6E675F]">@madam_luxe</p>
              </div>
              <span className="text-xs">↗</span>
            </a>

            <a href="https://www.instagram.com/madam_luxe_?igsi=MWs0M3Q5ZW9qd2xmMA==" target="_blank" rel="noopener noreferrer" className="p-4 bg-[#F5EBE1] border border-[#DAC9B9] hover:border-[#121212] transition flex items-center justify-between">
              <div>
                <h4 className="font-serif text-sm font-semibold">Instagram Profil</h4>
                <p className="text-xs text-[#6E675F]">@madam_luxe_</p>
              </div>
              <span className="text-xs">↗</span>
            </a>

            <a href="https://t.me/shkrzd17" target="_blank" rel="noopener noreferrer" className="p-4 bg-[#F5EBE1] border border-[#DAC9B9] hover:border-[#121212] transition flex items-center justify-between">
              <div>
                <h4 className="font-serif text-sm font-semibold">Telegram Admin</h4>
                <p className="text-xs text-[#6E675F]">@shkrzd17</p>
              </div>
              <span className="text-xs">↗</span>
            </a>

            <a href="https://maps.app.goo.gl/PdgUvkFruoSa1tHz5?g_st=ac" target="_blank" rel="noopener noreferrer" className="p-4 bg-[#121212] text-[#F5EBE1] border border-[#121212] transition flex items-center justify-between">
              <div>
                <h4 className="font-serif text-sm font-semibold">Google Maps Manzil</h4>
                <p className="text-xs text-[#F5EBE1]/70">Xaritada ochish</p>
              </div>
              <span className="text-xs">↗</span>
            </a>
          </div>

          <div className="lg:col-span-7 h-72 lg:h-auto border border-[#DAC9B9] overflow-hidden bg-[#F5EBE1] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191885.50264188574!2d69.13928292868725!3d41.28277054942941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa58445!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              className="w-full h-full border-0 filter grayscale contrast-125 opacity-90"
              allowFullScreen={false}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ================= MODAL ================= */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#121212]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative bg-[#F5EBE1] max-w-lg w-full border border-[#DAC9B9] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-[#121212] font-bold text-lg hover:opacity-70"
            >
              ✕
            </button>
            <div className="relative aspect-[3/4] max-h-[60vh] overflow-hidden mb-3 border border-[#DAC9B9] bg-[#ECE0D4]">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#6E675F] block">
                {selectedProduct.categoryName}
              </span>
              <h3 className="font-serif text-xl font-semibold mt-1">
                {selectedProduct.title}
              </h3>
              <p className="text-xs text-[#6E675F] mt-1 italic">Ko'rgazmali model</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[#DAC9B9] py-6 text-center text-xs text-[#6E675F]">
        <p className="font-serif text-sm text-[#121212] tracking-widest font-semibold mb-1">
          MADAM LUXE
        </p>
        <p>© 2026 MADAM LUXE. Barcha huquqlar himoyalangan.</p>
      </footer>

    </div>
  );
}