"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, BookOpen, Store } from "lucide-react";
import { UNIDADES, UnidadeInfo } from "@/lib/unidades";

function getBranchStatus() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const isOpen = minutes >= 17 * 60 + 30; // 17:30h
  return {
    isOpen,
    openingTime: "17h30",
    closingTime: "00h",
  };
}

export default function HomeSeletor() {
  const [lastVisited, setLastVisited] = useState<UnidadeInfo | null>(null);
  const [status, setStatus] = useState({ isOpen: false, openingTime: "17h30", closingTime: "00h" });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Só renderiza depois de montar: hora e localStorage diferem entre servidor e navegador (evita erro de hidratação).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setStatus(getBranchStatus());
    const saved = localStorage.getItem("soberano-unidade");
    if (saved && UNIDADES[saved]) {
      setLastVisited(UNIDADES[saved]);
    }

    const id = setInterval(() => {
      setStatus(getBranchStatus());
    }, 60_000);

    return () => clearInterval(id);
  }, []);

  const handleSelect = (slug: string) => {
    localStorage.setItem("soberano-unidade", slug);
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen bg-brand-charcoal text-white flex flex-col justify-between overflow-hidden">
      {/* Glow de fundo */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-orange/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-amber/10 blur-[120px]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at center, rgba(234,88,12,0.03) 0%, transparent 70%)"
          }}
        />
      </div>

      {/* Header — compacto no mobile */}
      <header className="w-full max-w-7xl mx-auto px-6 py-4 md:py-6 flex items-center justify-between z-10">
        <div className="relative h-9 w-36 md:h-12 md:w-48">
          <Image
            src="/brand/wordmark+logo.svg"
            alt="Soberano Burguer"
            fill
            className="object-contain"
            priority
          />
        </div>
        <span className="font-label text-[9px] md:text-[10px] font-bold tracking-[0.25em] uppercase text-brand-amber bg-black/40 border border-brand-amber/20 px-3 py-1 md:px-3.5 md:py-1.5 rounded backdrop-blur-md">
          O Reinado
        </span>
      </header>

      {/* Toast de Visita Anterior — muito mais compacto no mobile */}
      {lastVisited && (
        <div className="w-full max-w-xl mx-auto px-4 z-20 animate-in fade-in slide-in-from-top duration-500 my-1 md:my-0">
          <div className="bg-black/60 border border-brand-amber/20 backdrop-blur-xl rounded-xl p-2.5 md:p-4 flex items-center justify-between gap-4 shadow-2xl">
            <div className="flex items-center gap-2 md:gap-3">
              <span className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-brand-amber/10 flex items-center justify-center text-brand-amber shrink-0">
                <Store className="w-3.5 h-3.5 md:w-4 md:h-4" />
              </span>
              <p className="text-[11px] md:text-sm text-white/80">
                Unidade recente: <strong className="text-white">{lastVisited.cidade}</strong>
              </p>
            </div>
            <Link
              href={`/${lastVisited.slug}`}
              onClick={() => handleSelect(lastVisited.slug)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-soberano-gradient text-white text-[10px] font-black uppercase tracking-wider hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Entrar
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-4 md:py-12 z-10 max-w-5xl mx-auto w-full">
        {/* Título principal — Reduzido e otimizado no mobile */}
        <div className="text-center mb-6 md:mb-10 max-w-2xl">
          <h1 className="font-heading text-4xl md:text-7xl leading-none uppercase tracking-[0.01em] mb-2 md:mb-4">
            Escolha seu <span className="text-soberano-gradient">Reinado</span>
          </h1>
          <p className="text-white/60 text-[12px] md:text-base leading-relaxed px-4 md:px-0">
            Selecione a unidade para acessar o cardápio local e fazer seu pedido.
          </p>
        </div>

        {/* ── DESIGN MOBILE: Cards Horizontais Compactos (Sem Scroll) ── */}
        <div className="flex flex-col gap-3 w-full md:hidden px-2">
          {Object.values(UNIDADES).map((unidade) => {
            const isSR = unidade.id === "santa-rita";

            return (
              <div
                key={unidade.id}
                className="relative rounded-2xl border border-white/10 bg-brand-gray/60 p-4 overflow-hidden flex items-center justify-between gap-4 h-[135px] shadow-lg"
              >
                {/* Background overlay escuro */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-0 pointer-events-none" />

                {/* Imagem de fundo com opacidade sutil */}
                <div className="absolute inset-0 w-full h-full -z-10 opacity-20">
                  <Image
                    src={isSR ? "/images/interior.webp" : "/images/hero-bg.webp"}
                    alt={unidade.nome}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Conteúdo textual (Esquerda) */}
                <div className="z-10 flex flex-col justify-between h-full py-0.5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[9px] text-white/40 tracking-[0.08em] uppercase">
                        Unidade {isSR ? "01" : "02"}
                      </span>
                      <span
                        className={`flex items-center gap-1 text-[9px] font-bold tracking-[0.1em] uppercase px-1.5 py-0.5 rounded-full bg-black/60 border ${
                          status.isOpen
                            ? "text-green-400 border-green-500/20"
                            : "text-red-400 border-red-500/20"
                        }`}
                      >
                        <span
                          className={`w-1 h-1 rounded-full ${
                            status.isOpen ? "bg-green-500 animate-pulse" : "bg-red-500"
                          }`}
                        />
                        {status.isOpen ? "Aberto" : "Fechado"}
                      </span>
                    </div>

                    <h3 className="font-heading text-3xl uppercase leading-none text-white">
                      {unidade.cidade}
                    </h3>
                    <p className="text-brand-amber font-sans text-[10px] font-black uppercase tracking-widest mt-0.5">
                      {unidade.bairro}
                    </p>
                  </div>

                  <div className="flex gap-1.5 items-center text-white/40 text-[10px] leading-none">
                    <MapPin className="w-3 h-3 text-brand-amber shrink-0" />
                    <span className="line-clamp-1 max-w-[170px]">{unidade.endereco.split(" - ")[0]}</span>
                  </div>
                </div>

                {/* Ações Verticais (Direita) */}
                <div className="z-10 flex flex-col gap-2 shrink-0 justify-center h-full">
                  <Link
                    href={`/${unidade.slug}`}
                    onClick={() => handleSelect(unidade.slug)}
                    className="flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl bg-soberano-gradient text-white text-[10px] font-black uppercase tracking-[0.1em] transition-transform active:scale-95 shadow-md shadow-brand-orange/15 w-[110px]"
                  >
                    Entrar
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex gap-1.5">
                    <a
                      href={unidade.cardapioLink}
                      target="_blank"
                      aria-label="Cardápio"
                      className="flex-1 flex items-center justify-center py-2 rounded-lg border border-white/5 bg-white/[0.03] hover:bg-white/[0.08] text-white/80 hover:text-white transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-brand-amber" />
                    </a>
                    <a
                      href={unidade.whatsappLink}
                      target="_blank"
                      aria-label="WhatsApp"
                      className="flex-1 flex items-center justify-center py-2 rounded-lg border border-white/5 bg-white/[0.03] hover:bg-white/[0.08] text-white/80 hover:text-white transition-colors"
                    >
                      <svg className="w-3.5 h-3.5 fill-green-400" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M3.50002 12C3.50002 7.30558 7.3056 3.5 12 3.5C16.6944 3.5 20.5 7.30558 20.5 12C20.5 16.6944 16.6944 20.5 12 20.5C10.3278 20.5 8.77127 20.0182 7.45798 19.1861C7.21357 19.0313 6.91408 18.9899 6.63684 19.0726L3.75769 19.9319L4.84173 17.3953C4.96986 17.0955 4.94379 16.7521 4.77187 16.4751C3.9657 15.176 3.50002 13.6439 3.50002 12ZM12 1.5C6.20103 1.5 1.50002 6.20101 1.50002 12C1.50002 13.8381 1.97316 15.5683 2.80465 17.0727L1.08047 21.107C0.928048 21.4637 0.99561 21.8763 1.25382 22.1657C1.51203 22.4552 1.91432 22.5692 2.28599 22.4582L6.78541 21.1155C8.32245 21.9965 10.1037 22.5 12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5ZM14.2925 14.1824L12.9783 15.1081C12.3628 14.7575 11.6823 14.2681 10.9997 13.5855C10.2901 12.8759 9.76402 12.1433 9.37612 11.4713L10.2113 10.7624C10.5697 10.4582 10.6678 9.94533 10.447 9.53028L9.38284 7.53028C9.23954 7.26097 8.98116 7.0718 8.68115 7.01654C8.38113 6.96129 8.07231 7.046 7.84247 7.24659L7.52696 7.52195C6.76823 8.18414 6.3195 9.2723 6.69141 10.3741C7.07698 11.5163 7.89983 13.314 9.58552 14.9997C11.3991 16.8133 13.2413 17.5275 14.3186 17.8049C15.1866 18.0283 16.008 17.7288 16.5868 17.2572L17.1783 16.7752C17.4313 16.5691 17.5678 16.2524 17.544 15.9269C17.5201 15.6014 17.3389 15.308 17.0585 15.1409L15.3802 14.1409C15.0412 13.939 14.6152 13.9552 14.2925 14.1824Z" fill="currentColor" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── DESIGN DESKTOP: Cards Tradicionais Imersivos (Grid) ── */}
        <div className="hidden md:grid grid-cols-2 gap-8 w-full">
          {Object.values(UNIDADES).map((unidade) => {
            const isSR = unidade.id === "santa-rita";

            return (
              <div
                key={unidade.id}
                className="group relative rounded-3xl border border-white/10 bg-brand-gray/50 hover:border-brand-amber/30 transition-all duration-500 overflow-hidden flex flex-col justify-between shadow-xl"
              >
                {/* Background overlay de hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-0 pointer-events-none" />

                {/* Imagem representativa da unidade (escura) */}
                <div className="absolute inset-0 w-full h-full -z-10 opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700">
                  <Image
                    src={isSR ? "/images/interior.webp" : "/images/hero-bg.webp"}
                    alt={unidade.nome}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Top: Status Badges */}
                <div className="p-6 flex items-center justify-between z-10">
                  <span className="font-mono text-xs text-white/40 tracking-[0.08em] uppercase">
                    Unidade {isSR ? "01" : "02"}
                  </span>

                  <span
                    className={`flex items-center gap-1.5 font-label text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full bg-black/60 border backdrop-blur-md ${
                      status.isOpen
                        ? "text-green-400 border-green-500/20"
                        : "text-red-400 border-red-500/20"
                    }`}
                  >
                    <span
                      className={`w-[6px] h-[6px] rounded-full ${
                        status.isOpen
                          ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"
                          : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                      }`}
                    />
                    {status.isOpen ? "Aberto" : "Fechado"}
                  </span>
                </div>

                {/* Bottom: Info e Ações */}
                <div className="p-6 md:p-8 z-10 mt-20">
                  <h3 className="font-heading text-4xl md:text-5xl uppercase leading-none mb-2 text-white">
                    {unidade.cidade}
                  </h3>
                  <p className="text-brand-amber font-sans text-xs font-black uppercase tracking-widest mb-4">
                    {unidade.bairro}
                  </p>

                  <div className="flex gap-2.5 items-center mb-6 text-white/50 text-xs">
                    <MapPin className="w-3.5 h-3.5 text-brand-amber shrink-0" />
                    <span className="line-clamp-1">{unidade.endereco}</span>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col gap-3">
                    <Link
                      href={`/${unidade.slug}`}
                      onClick={() => handleSelect(unidade.slug)}
                      className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-soberano-gradient text-white text-xs font-black uppercase tracking-[0.15em] transition-transform hover:scale-[1.02] shadow-lg shadow-brand-orange/15"
                    >
                      Acessar Site
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {/* Quick Actions (Ações Rápidas) */}
                    <div className="grid grid-cols-2 gap-2 mt-1">
                      <a
                        href={unidade.cardapioLink}
                        target="_blank"
                        className="flex items-center justify-center gap-1.5 py-3 rounded-xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-brand-amber" />
                        Cardápio
                      </a>
                      <a
                        href={unidade.whatsappLink}
                        target="_blank"
                        className="flex items-center justify-center gap-1.5 py-3 rounded-xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
                      >
                        <svg className="w-3.5 h-3.5 fill-green-400" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" clipRule="evenodd" d="M3.50002 12C3.50002 7.30558 7.3056 3.5 12 3.5C16.6944 3.5 20.5 7.30558 20.5 12C20.5 16.6944 16.6944 20.5 12 20.5C10.3278 20.5 8.77127 20.0182 7.45798 19.1861C7.21357 19.0313 6.91408 18.9899 6.63684 19.0726L3.75769 19.9319L4.84173 17.3953C4.96986 17.0955 4.94379 16.7521 4.77187 16.4751C3.9657 15.176 3.50002 13.6439 3.50002 12ZM12 1.5C6.20103 1.5 1.50002 6.20101 1.50002 12C1.50002 13.8381 1.97316 15.5683 2.80465 17.0727L1.08047 21.107C0.928048 21.4637 0.99561 21.8763 1.25382 22.1657C1.51203 22.4552 1.91432 22.5692 2.28599 22.4582L6.78541 21.1155C8.32245 21.9965 10.1037 22.5 12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5ZM14.2925 14.1824L12.9783 15.1081C12.3628 14.7575 11.6823 14.2681 10.9997 13.5855C10.2901 12.8759 9.76402 12.1433 9.37612 11.4713L10.2113 10.7624C10.5697 10.4582 10.6678 9.94533 10.447 9.53028L9.38284 7.53028C9.23954 7.26097 8.98116 7.0718 8.68115 7.01654C8.38113 6.96129 8.07231 7.046 7.84247 7.24659L7.52696 7.52195C6.76823 8.18414 6.3195 9.2723 6.69141 10.3741C7.07698 11.5163 7.89983 13.314 9.58552 14.9997C11.3991 16.8133 13.2413 17.5275 14.3186 17.8049C15.1866 18.0283 16.008 17.7288 16.5868 17.2572L17.1783 16.7752C17.4313 16.5691 17.5678 16.2524 17.544 15.9269C17.5201 15.6014 17.3389 15.308 17.0585 15.1409L15.3802 14.1409C15.0412 13.939 14.6152 13.9552 14.2925 14.1824Z" fill="currentColor" />
                        </svg>
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer — compacto no mobile */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-4 md:py-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4 z-10 text-center md:text-left">
        <p className="text-[10px] md:text-[11px] text-white/30">
          © 2026 Soberano Burguer · Todos os direitos reservados
        </p>
        <p className="text-[9px] md:text-[10px] text-white/30 tracking-[0.04em]">
          Desenvolvido por <a href="https://richardgomes.com.br" target="_blank" rel="noopener noreferrer" className="text-white/50 font-semibold hover:text-brand-amber hover:underline underline-offset-4 transition-colors">Richard G. - Soluções Digitais</a>
        </p>
      </footer>
    </div>
  );
}
