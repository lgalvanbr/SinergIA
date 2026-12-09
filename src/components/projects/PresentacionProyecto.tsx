"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { easeApple } from "@/lib/motion";
import { useVideoWhenVisible } from "@/lib/useVideoWhenVisible";
import { LogoProyecto } from "./LogoProyecto";
import type { Documentacion } from "./documentacion";
import type { FuncionVisor } from "./funcionesVisor";

/**
 * Presentación de un proyecto a todo el ancho, con la misma estructura del
 * relato de la Mesa Vibratoria: apertura con el visor de fondo, filosofía de
 * diseño, una sección por función con su clip real, datos y tecnología, y el
 * video promocional. Los clips solo se reproducen mientras están en pantalla.
 */

function Aparece({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: easeApple }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function VideoVisible({ src, poster, className = "", controles = false }: { src: string; poster: string; className?: string; controles?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useVideoWhenVisible(ref, videoRef, !reduce && !controles);
  return (
    <div ref={ref} className={className}>
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        loop={!controles}
        playsInline
        controls={controles}
        preload="metadata"
        poster={poster}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}

function Eyebrow({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-wider mb-4" style={{ color }}>
      {children}
    </div>
  );
}

export function PresentacionProyecto({
  id,
  titulo,
  linea,
  estado,
  doc,
  funciones,
  promo,
  cta,
}: {
  id: string;
  titulo: string;
  linea: string;
  estado: string;
  doc: Documentacion;
  funciones: FuncionVisor[];
  promo?: { src: string; poster: string };
  cta?: string;
}) {
  const c = doc.color;
  const fondo = doc.video ?? { src: funciones[0].video, poster: funciones[0].poster };

  return (
    <div>
      {/* Apertura */}
      <section data-nav-theme="dark" className="relative min-h-[82vh] bg-[#0a0b0d] text-white overflow-hidden flex items-end">
        <VideoVisible src={fondo.src} poster={fondo.poster} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: c }} />
        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-20 pt-32">
          <Aparece>
            <div className="flex items-center gap-4 mb-6">
              <LogoProyecto id={id} color={c} size={60} />
              <div className="text-[13px]">
                <div className="font-semibold uppercase tracking-wider" style={{ color: c }}>
                  {linea}
                </div>
                <div className="text-white/55">{estado}</div>
              </div>
            </div>
            <h2 className="text-4xl sm:text-7xl font-semibold tracking-tight leading-[1.02] text-balance max-w-4xl mb-6">{titulo}</h2>
            <p className="text-base sm:text-xl text-white/75 leading-relaxed max-w-3xl mb-8">{doc.proposito}</p>
            {doc.url && (
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white text-[15px] font-medium hover:opacity-90 transition-opacity"
                style={{ backgroundColor: c }}
              >
                {cta ?? "Abrir el visor"} <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </Aparece>
        </div>
      </section>

      {/* Filosofía de diseño */}
      <section className="bg-white py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Aparece className="max-w-3xl mb-10">
            <Eyebrow color={c}>Filosofía de diseño</Eyebrow>
            <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight text-black text-balance mb-4">Principios del visor</h3>
            <p className="text-base sm:text-lg text-foreground-secondary leading-relaxed">Dirigido a: {doc.publico.charAt(0).toLowerCase() + doc.publico.slice(1)}</p>
          </Aparece>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {doc.filosofia.map((f, i) => (
              <Aparece key={f.titulo} delay={i * 0.08} className="p-6 rounded-2xl bg-background-subtle" >
                <div className="h-1 w-10 rounded-full mb-5" style={{ backgroundColor: c }} />
                <div className="text-lg font-semibold text-black mb-2">{f.titulo}</div>
                <p className="text-[15px] text-foreground-secondary leading-relaxed">{f.texto}</p>
              </Aparece>
            ))}
          </div>
        </div>
      </section>

      {/* Funciones, una por una */}
      <section data-nav-theme="dark" className="bg-[#0a0b0d] text-white py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Aparece className="max-w-3xl mb-14 sm:mb-20">
            <Eyebrow color={c}>Funciones</Eyebrow>
            <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight text-balance">Lo que permite hacer, en el visor real</h3>
          </Aparece>
          <div className="space-y-20 sm:space-y-28">
            {funciones.map((f, i) => (
              <div key={f.titulo} className={`grid lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-14 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Aparece>
                  <VideoVisible src={f.video} poster={f.poster} className="relative aspect-video rounded-2xl overflow-hidden bg-black ring-1 ring-white/10" />
                </Aparece>
                <Aparece delay={0.1}>
                  <div className="font-mono text-sm mb-3" style={{ color: c }}>
                    {String(i + 1).padStart(2, "0")} / {String(funciones.length).padStart(2, "0")}
                  </div>
                  <h4 className="text-2xl sm:text-4xl font-semibold tracking-tight mb-4 text-balance">{f.titulo}</h4>
                  <p className="text-base sm:text-lg text-white/70 leading-relaxed">{f.texto}</p>
                </Aparece>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Datos y tecnología */}
      <section className="bg-white py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <Aparece>
            <Eyebrow color={c}>Datos y fuentes</Eyebrow>
            <ul className="space-y-3">
              {doc.datos.map((d) => (
                <li key={d} className="text-[16px] text-black/80 leading-relaxed flex gap-3">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: c }} />
                  {d}
                </li>
              ))}
            </ul>
          </Aparece>
          <Aparece delay={0.1}>
            <Eyebrow color={c}>Tecnología</Eyebrow>
            <div className="flex flex-wrap gap-2">
              {doc.tecnologia.map((t) => (
                <span key={t} className="text-sm px-3 py-1.5 rounded-full border border-border-strong text-black/75">
                  {t}
                </span>
              ))}
            </div>
          </Aparece>
        </div>
      </section>

      {/* Video promocional */}
      {promo && (
        <section data-nav-theme="dark" className="bg-[#0a0b0d] text-white py-20 sm:py-28 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <Aparece className="max-w-3xl mb-10">
              <Eyebrow color={c}>En video</Eyebrow>
              <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight text-balance">{titulo} en 30 segundos</h3>
            </Aparece>
            <Aparece>
              <VideoVisible src={promo.src} poster={promo.poster} controles className="relative aspect-video rounded-2xl overflow-hidden bg-black ring-1 ring-white/10" />
            </Aparece>
          </div>
        </section>
      )}
    </div>
  );
}
