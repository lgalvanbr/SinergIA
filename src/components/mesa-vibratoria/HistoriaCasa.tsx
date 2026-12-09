"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, Box, FileText, Glasses, Globe2, Laptop, Smartphone } from "lucide-react";
import { easeApple } from "@/lib/motion";
import { useVideoWhenVisible } from "@/lib/useVideoWhenVisible";
import { sensores } from "./sensores";

const DEMO_URL = "https://casa-vibratoria.vercel.app/modelo3d.html";
const CIMOC_URL = "https://cimoc.uniandes.edu.co/";

/**
 * Relato de la Mesa Vibratoria, a todo el ancho, debajo de las pestañas de
 * /proyectos. Se lee de corrido: cada escena arranca su animación sola cuando
 * entra en pantalla (por tiempo, no por la posición del scroll) y se pausa al
 * salir. El eje del relato es qué aportó SinergIA sobre el ensayo del CIMOC:
 * conectar los sensores al mundo, reconstruir lo que hizo la casa y medir con
 * LiDAR cómo quedó.
 */

/** Progreso 0→1 que corre por tiempo mientras `ref` está en pantalla. */
function useReproducir(ref: RefObject<Element | null>, duracion: number, repetir = true): MotionValue<number> {
  const reduce = useReducedMotion();
  const p = useMotionValue(reduce ? 1 : 0);
  const visible = useInView(ref, { amount: 0.35 });
  useEffect(() => {
    if (reduce) {
      p.set(1);
      return;
    }
    if (!visible || (!repetir && p.get() >= 1)) return;
    p.set(0);
    const anim = animate(p, 1, {
      duration: duracion,
      ease: "linear",
      repeat: repetir ? Infinity : 0,
      repeatDelay: 1.2,
    });
    return () => anim.stop();
  }, [visible, reduce, duracion, repetir, p]);
  return p;
}

function Eyebrow({ children, dark = true }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`text-[12px] sm:text-[13px] font-semibold uppercase tracking-wider mb-4 ${dark ? "text-yellow" : "text-yellow-ink"}`}>
      {children}
    </div>
  );
}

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

function Cuadricula() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "34px 34px",
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Apertura                                                            */
/* ------------------------------------------------------------------ */

function Apertura() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useVideoWhenVisible(ref, videoRef, !reduce);
  return (
    <section ref={ref} data-nav-theme="dark" className="relative min-h-[88vh] bg-[#0a0b0d] text-white overflow-hidden flex items-end">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/projects/mesa/apertura-poster.23773247.jpg)" }} />
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay={!reduce}
        loop
        muted
        playsInline
        preload="metadata"
        poster="/projects/mesa/apertura-poster.23773247.jpg"
      >
        <source src="/projects/mesa/apertura.23773247.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
      <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24 pt-32">
        <Aparece>
          <Eyebrow>Mesa Vibratoria · CIMOC y Laboratorio SinergIA</Eyebrow>
          <h2 className="text-4xl sm:text-7xl font-semibold tracking-tight leading-[1.02] text-balance max-w-5xl mb-6">
            Monitoreo remoto y reconstrucción de la respuesta sísmica de una vivienda de dos pisos
          </h2>
          <p className="text-base sm:text-xl text-white/75 leading-relaxed max-w-3xl">
            Sobre un ensayo en mesa vibratoria ejecutado por el CIMOC, el Laboratorio SinergIA
            desarrolló la transmisión remota de la instrumentación, un gemelo digital que reproduce la
            respuesta registrada y un levantamiento LiDAR antes y después del ensayo para cuantificar
            el estado final de la estructura.
          </p>
        </Aparece>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Dos equipos                                                         */
/* ------------------------------------------------------------------ */

function DosEquipos() {
  return (
    <section className="bg-white py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Aparece className="max-w-3xl mb-12">
          <Eyebrow dark={false}>1 · Alcance y responsabilidades</Eyebrow>
          <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight text-black text-balance">
            Un ensayo experimental y una plataforma de datos
          </h3>
        </Aparece>
        <div className="grid md:grid-cols-2 gap-4">
          <Aparece className="p-7 sm:p-9 rounded-2xl bg-background-subtle border border-border-soft">
            <div className="h-14 mb-6 flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos-grupos/cimoc.png" alt="CIMOC" className="h-full w-auto" />
            </div>
            <div className="text-sm text-foreground-secondary mb-1">Centro de Investigación en Materiales y Obras Civiles</div>
            <div className="text-xl font-semibold text-black mb-5">Espécimen, instrumentación y ensayo</div>
            <ul className="space-y-2.5">
              {[
                "Diseño y construcción del espécimen: vivienda de dos pisos en mampostería de bloque.",
                `Instrumentación con ${sensores.length} dispositivos (acelerómetros y LVDT) en muros y losas.`,
                "Ejecución del ensayo en la mesa vibratoria del Laboratorio CIAM con el registro Armenia 150.",
              ].map((t) => (
                <li key={t} className="text-[15px] text-foreground-secondary leading-relaxed pl-4 border-l-2 border-black/20">
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={CIMOC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-6 text-[14px] font-medium text-black underline decoration-black/30 underline-offset-4 hover:decoration-black"
            >
              cimoc.uniandes.edu.co <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Aparece>
          <Aparece delay={0.1} className="p-7 sm:p-9 rounded-2xl bg-black text-white">
            <div className="h-14 mb-6 flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/sinergia-logo-horizontal.webp" alt="SinergIA" className="h-9 w-auto invert" />
            </div>
            <div className="text-sm text-white/50 mb-1">Laboratorio de IA · Ingeniería Civil y Ambiental</div>
            <div className="text-xl font-semibold mb-5">Transmisión, reconstrucción y levantamiento</div>
            <ul className="space-y-2.5">
              {[
                "Transmisión de las lecturas del sistema de adquisición a través de una API web, con acceso remoto en tiempo real.",
                "Gemelo digital que reproduce la respuesta registrada por cada sensor sobre el modelo 3D de la estructura.",
                "Levantamiento LiDAR antes y después del ensayo y comparación de las nubes de puntos.",
              ].map((t) => (
                <li key={t} className="text-[15px] text-white/70 leading-relaxed pl-4 border-l-2 border-yellow">
                  {t}
                </li>
              ))}
            </ul>
          </Aparece>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* La casa instrumentada (recorrido 3D guiado)                         */
/* ------------------------------------------------------------------ */

const RecorridoSensores3D = dynamic(() => import("./RecorridoSensores3D").then((m) => m.RecorridoSensores3D), {
  ssr: false,
  loading: () => <div className="w-full h-[78vh] min-h-[520px] max-h-[860px] bg-[#0a0b0d]" />,
});

function CasaInstrumentada() {
  return (
    <section data-nav-theme="dark" className="relative bg-[#0a0b0d] text-white pt-20 sm:pt-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Aparece className="max-w-3xl mb-10">
          <Eyebrow>2 · Espécimen e instrumentación</Eyebrow>
          <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-balance mb-5">
            Distribución de la instrumentación
          </h3>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            Recorrido sobre el modelo 3D del espécimen. En cada vista se aísla un tipo de sensor
            instalado por el CIMOC y se describe la magnitud que registra.
          </p>
        </Aparece>
      </div>
      <RecorridoSensores3D />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · Conectar                                                       */
/* ------------------------------------------------------------------ */

const DESTINOS = [
  { y: 50, icon: Laptop, t: "Computador", c: "Navegador web" },
  { y: 150, icon: Smartphone, t: "Móvil", c: "Navegador web" },
  { y: 250, icon: Glasses, t: "Realidad virtual", c: "Meta Quest" },
  { y: 350, icon: Globe2, t: "Servicios web", c: "Otros sistemas" },
];

function Paquete({ d, dur, delay }: { d: string; dur: number; delay: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <motion.circle
      r={4}
      className="fill-yellow"
      style={{ offsetPath: `path("${d}")` }}
      initial={{ offsetDistance: "0%", opacity: 0 }}
      animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: "linear", times: [0, 0.1, 0.9, 1] }}
    />
  );
}

/** Señal en vivo ilustrativa que se desplaza en el monitor del diagrama. */
const SENAL = Array.from({ length: 121 }, (_, i) => {
  const k = i % 60;
  const y = 15 - 11 * Math.sin(k * 0.9) * Math.exp(-(((k - 30) / 14) ** 2));
  return `${i ? "L" : "M"}${i * 2} ${y.toFixed(2)}`;
}).join(" ");

function SenalEnVivo() {
  const reduce = useReducedMotion();
  return (
    <svg x="20" y="40" width="120" height="30" viewBox="0 0 120 30">
      <motion.path
        d={SENAL}
        fill="none"
        className="stroke-yellow"
        strokeWidth={1.5}
        animate={reduce ? undefined : { x: [0, -120] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}

/** Versión vertical del diagrama de transmisión, para pantallas angostas. */
function DiagramaVertical() {
  const tramo1 = "M180 150 L180 210";
  const tramo2 = "M180 310 L180 360";
  const destinos = DESTINOS.map((d, i) => ({ ...d, x: i % 2 ? 268 : 92, y: i < 2 ? 560 : 636 }));
  const salidas = destinos.map((d) => `M180 464 C180 510, ${d.x} 500, ${d.x} ${d.y - 22}`);
  return (
    <svg viewBox="0 0 360 680" className="md:hidden w-full max-w-sm mx-auto h-auto" role="img" aria-label="Diagrama: de los sensores al laboratorio, a la API y a los dispositivos">
      {[tramo1, tramo2, ...salidas].map((d) => (
        <path key={d} d={d} fill="none" className="stroke-white/20" strokeWidth={1.5} strokeDasharray="4 6" />
      ))}
      {[0, 0.6].map((dl) => (
        <Paquete key={`a${dl}`} d={tramo1} dur={1.2} delay={dl} />
      ))}
      {[0.3, 0.9].map((dl) => (
        <Paquete key={`b${dl}`} d={tramo2} dur={1.2} delay={dl} />
      ))}
      {salidas.map((d, i) => (
        <Paquete key={d} d={d} dur={1.6} delay={0.5 + i * 0.3} />
      ))}

      <g transform="translate(125 20)">
        <rect width="110" height="110" rx="8" className="fill-white/5 stroke-white/30" />
        <path d="M22 92V30H88V92M18 61H92" className="stroke-white/70" strokeWidth="2" fill="none" />
        {[
          [55, 26],
          [55, 57],
          [24, 78],
          [86, 44],
        ].map(([x, y], i) => (
          <motion.rect key={i} x={x - 4} y={y - 4} width={8} height={8} rx={1.5} className="fill-yellow" animate={{ opacity: [1, 0.35, 1] }} transition={{ duration: 1.4, delay: i * 0.25, repeat: Infinity }} />
        ))}
      </g>
      <text x="252" y="70" className="fill-white text-[13px] font-semibold">Espécimen</text>
      <text x="252" y="88" className="fill-white/45 text-[11px]">{sensores.length} sensores</text>

      <g transform="translate(110 210)">
        <rect width="140" height="100" rx="10" className="fill-white/5 stroke-white/30" />
        <text x="16" y="26" className="fill-white/50 text-[10px] uppercase tracking-wider">LabVIEW · .lvm</text>
        <SenalEnVivo />
      </g>
      <text x="262" y="255" className="fill-white text-[13px] font-semibold">Adquisición</text>
      <text x="262" y="273" className="fill-white/45 text-[11px]">laboratorio CIAM</text>

      <g transform="translate(180 412)">
        <motion.circle r="56" className="fill-yellow/10" animate={{ r: [50, 58, 50] }} transition={{ duration: 2.4, repeat: Infinity }} />
        <circle r="48" className="fill-yellow" />
        <text y="-3" textAnchor="middle" className="fill-black text-[14px] font-semibold">API</text>
        <text y="15" textAnchor="middle" className="fill-black/60 text-[10px]">SinergIA</text>
      </g>

      {destinos.map((d) => (
        <g key={d.t} transform={`translate(${d.x - 80} ${d.y - 22})`}>
          <rect width="160" height="44" rx="22" className="fill-white/5 stroke-white/25" />
          <d.icon x={14} y={12} width={20} height={20} className="text-yellow" strokeWidth={1.6} />
          <text x="42" y="20" className="fill-white text-[12px] font-medium">{d.t}</text>
          <text x="42" y="34" className="fill-white/45 text-[10px]">{d.c}</text>
        </g>
      ))}
    </svg>
  );
}

function Conectar() {
  const ORIGEN = { x: 140, y: 200 };
  const LAB = { x: 360, y: 200 };
  const API = { x: 590, y: 200 };
  const tramo1 = `M${ORIGEN.x + 60} ${ORIGEN.y} L${LAB.x - 60} ${LAB.y}`;
  const tramo2 = `M${LAB.x + 60} ${LAB.y} L${API.x - 60} ${API.y}`;
  const salidas = DESTINOS.map((dst) => `M${API.x + 60} ${API.y} C${API.x + 140} ${API.y}, ${770} ${dst.y}, ${840} ${dst.y}`);
  return (
    <section data-nav-theme="dark" className="relative bg-[#0a0b0d] text-white py-20 sm:py-28 px-5 sm:px-8 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(700px circle at 75% 45%, rgba(255,222,0,0.10), transparent 65%)" }} />
      <div className="relative max-w-6xl mx-auto">
        <Aparece className="max-w-3xl mb-12">
          <Eyebrow>3 · Adquisición y transmisión</Eyebrow>
          <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-balance mb-5">
            Acceso remoto a la instrumentación
          </h3>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            El sistema de adquisición del laboratorio (LabVIEW) almacena cada ensayo en archivos .lvm.
            Una API desarrollada en Flask consulta ese equipo, registra las lecturas nuevas en una base
            de datos y las expone a través de servicios web. Con ello, el ensayo puede seguirse desde un
            navegador, un dispositivo móvil o un visor de realidad virtual, sin acceso físico al
            laboratorio.
          </p>
        </Aparece>

        <DiagramaVertical />
        <div className="hidden md:block">
          <svg viewBox="0 0 1000 400" className="w-full h-auto" role="img" aria-label="Diagrama: de los sensores al laboratorio, a la API y a dispositivos en todo el mundo">
            {[tramo1, tramo2, ...salidas].map((d) => (
              <path key={d} d={d} fill="none" className="stroke-white/15" strokeWidth={1.5} strokeDasharray="4 6" />
            ))}
            {[0, 0.6, 1.2].map((dl) => (
              <Paquete key={`a${dl}`} d={tramo1} dur={1.8} delay={dl} />
            ))}
            {[0.3, 0.9, 1.5].map((dl) => (
              <Paquete key={`b${dl}`} d={tramo2} dur={1.8} delay={dl} />
            ))}
            {salidas.map((d, i) => (
              <Paquete key={d} d={d} dur={2} delay={0.6 + i * 0.35} />
            ))}

            {/* Casa */}
            <g transform={`translate(${ORIGEN.x - 55} ${ORIGEN.y - 70})`}>
              <rect width="110" height="140" rx="6" className="fill-white/5 stroke-white/30" />
              <path d="M18 120 V40 H92 V120 M14 80 H96" className="stroke-white/70" strokeWidth="2" fill="none" />
              {[
                [55, 36],
                [55, 76],
                [20, 100],
                [90, 60],
                [55, 116],
              ].map(([x, y], i) => (
                <motion.rect
                  key={i}
                  x={x - 4}
                  y={y - 4}
                  width={8}
                  height={8}
                  rx={1.5}
                  className="fill-yellow"
                  animate={{ opacity: [1, 0.35, 1] }}
                  transition={{ duration: 1.4, delay: i * 0.25, repeat: Infinity }}
                />
              ))}
            </g>
            <text x={ORIGEN.x} y={ORIGEN.y + 98} textAnchor="middle" className="fill-white text-[15px] font-semibold">Espécimen · {sensores.length} sensores</text>
            <text x={ORIGEN.x} y={ORIGEN.y + 118} textAnchor="middle" className="fill-white/45 text-[12px]">CIMOC · mesa del CIAM</text>

            {/* Laboratorio */}
            <g transform={`translate(${LAB.x - 80} ${LAB.y - 55})`}>
              <rect width="160" height="110" rx="10" className="fill-white/5 stroke-white/30" />
              <text x="20" y="28" className="fill-white/50 text-[11px] uppercase tracking-wider">LabVIEW · .lvm</text>
              <SenalEnVivo />
              <rect x="20" y="82" width="120" height="6" rx="3" className="fill-white/10" />
            </g>
            <text x={LAB.x} y={LAB.y + 83} textAnchor="middle" className="fill-white text-[15px] font-semibold">Adquisición</text>
            <text x={LAB.x} y={LAB.y + 103} textAnchor="middle" className="fill-white/45 text-[12px]">LabVIEW, laboratorio CIAM</text>

            {/* API */}
            <g transform={`translate(${API.x} ${API.y})`}>
              <motion.circle r="62" className="fill-yellow/10" animate={{ r: [56, 66, 56] }} transition={{ duration: 2.4, repeat: Infinity }} />
              <circle r="52" className="fill-yellow" />
              <text y="-4" textAnchor="middle" className="fill-black text-[15px] font-semibold">API</text>
              <text y="16" textAnchor="middle" className="fill-black/60 text-[11px]">SinergIA</text>
            </g>
            <text x={API.x} y={API.y + 90} textAnchor="middle" className="fill-white/45 text-[12px]">consulta, almacena y publica</text>

            {/* Destinos */}
            {DESTINOS.map((dst) => (
              <g key={dst.t} transform={`translate(850 ${dst.y - 22})`}>
                <rect width="140" height="44" rx="22" className="fill-white/5 stroke-white/25" />
                <dst.icon x={14} y={12} width={20} height={20} className="text-yellow" strokeWidth={1.6} />
                <text x="44" y="20" className="fill-white text-[13px] font-medium">{dst.t}</text>
                <text x="44" y="35" className="fill-white/45 text-[11px]">{dst.c}</text>
              </g>
            ))}
          </svg>
        </div>
        <p className="mt-6 text-[13px] text-white/40 max-w-3xl">
          Intervalo de consulta de 5 s; una lectura se almacena solo si el ensayo avanzó respecto a la
          anterior, lo que evita registros duplicados.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · Reconstruir                                                    */
/* ------------------------------------------------------------------ */

const T_SISMO = 20;
const envolvente = (t: number) => Math.min(1, (t / 4) ** 2 * Math.exp(2 - t / 2));
/** Aceleración del suelo ilustrativa (no es el registro del ensayo). */
const suelo = (t: number) =>
  (envolvente(t) *
    (Math.sin(2 * Math.PI * 1.3 * t) + 0.6 * Math.sin(2 * Math.PI * 2.7 * t + 1) + 0.35 * Math.sin(2 * Math.PI * 4.1 * t + 2))) /
  1.6;
/** Desplazamiento de la losa 1 respecto a la base (ilustrativo, en px exagerados). */
const respuesta = (t: number) => 14 * envolvente(Math.max(0, t - 0.4)) * Math.sin(2 * Math.PI * 2.2 * t - 0.6);
const desp = {
  base: (t: number) => suelo(t) * 10,
  piso1: (t: number) => suelo(t) * 10 + respuesta(t),
  cubierta: (t: number) => suelo(t) * 10 + respuesta(t) * 1.8,
};

/** Traza muestreada; redondeada para que servidor y navegador generen el mismo texto. */
function traza(f: (t: number) => number, escala: number) {
  const pts: string[] = [];
  for (let i = 0; i <= 400; i++) {
    const t = (i / 400) * T_SISMO;
    pts.push(`${((i / 400) * 1000).toFixed(1)},${(30 - f(t) * escala).toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
}
const TRAZAS = [
  { k: "Cubierta", d: traza(desp.cubierta, 0.9) },
  { k: "Losa piso 2", d: traza(desp.piso1, 0.9) },
  { k: "Base · mesa", d: traza(desp.base, 0.9) },
];

/** Toma de Blender: el modelo 3D del espécimen durante el sismo ilustrativo. */
function VideoEnsayo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useVideoWhenVisible(ref, videoRef, !reduce);
  return (
    <div ref={ref} className="relative aspect-video rounded-2xl overflow-hidden bg-black ring-1 ring-white/10">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        poster="/projects/mesa/ensayo-poster.c0f15676.jpg"
      >
        <source src="/projects/mesa/ensayo.c0f15676.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

function Reconstruir() {
  const ref = useRef<HTMLElement>(null);
  const p = useReproducir(ref, 12);
  const t = useTransform(p, [0, 1], [0, T_SISMO]);
  const cursor = useTransform(p, (v) => `${v * 100}%`);
  const segundos = useTransform(t, (v) => v.toFixed(1));

  return (
    <section ref={ref} data-nav-theme="dark" className="relative bg-[#0a0b0d] text-white py-20 sm:py-28 px-5 sm:px-8 overflow-hidden border-t border-white/10">
      <Cuadricula />
      <div className="relative max-w-6xl mx-auto">
        <Aparece className="max-w-3xl mb-10">
          <Eyebrow>4 · Reconstrucción de la respuesta</Eyebrow>
          <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-balance mb-5">
            Del registro a la deformada de la estructura
          </h3>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            Cada canal se asocia a su posición en el modelo, de modo que el registro temporal desplaza
            el nivel correspondiente. La reproducción permite revisar el evento a distintas velocidades
            y comparar la respuesta entre niveles, en particular la deriva de entrepiso, principal
            indicador del daño esperado en la estructura.
          </p>
        </Aparece>
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-center">
          <VideoEnsayo />
          <div>
            <div className="flex justify-between text-[12px] text-white/45 mb-3">
              <span>Desplazamiento lateral por nivel</span>
              <span className="font-mono">
                t = <motion.span>{segundos}</motion.span> s
              </span>
            </div>
            <div className="relative space-y-4">
              {TRAZAS.map((tr) => (
                <div key={tr.k}>
                  <div className="text-[12px] text-white/60 mb-1">{tr.k}</div>
                  <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className="w-full h-14">
                    <line x1="0" y1="30" x2="1000" y2="30" className="stroke-white/10" vectorEffect="non-scaling-stroke" />
                    <path d={tr.d} fill="none" className="stroke-white/15" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
                    <motion.path d={tr.d} fill="none" className="stroke-yellow" strokeWidth={1.6} vectorEffect="non-scaling-stroke" style={{ pathLength: p }} />
                  </svg>
                </div>
              ))}
              <motion.div className="absolute top-0 bottom-0 w-px bg-white/40" style={{ left: cursor }} />
            </div>
            <p className="mt-5 text-[12px] text-white/35 leading-relaxed">
              Señales ilustrativas con deformación amplificada para su visualización. Los registros
              medidos se presentarán en el artículo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Gemelo digital (visor 3D nativo)                                    */
/* ------------------------------------------------------------------ */

const GemeloCasa3D = dynamic(() => import("./GemeloCasa3D").then((m) => m.GemeloCasa3D), {
  ssr: false,
  loading: () => <div className="h-[640px] rounded-2xl border border-white/10 bg-[#111214]" />,
});

const FUNCIONES = [
  "Ubicación de cada sensor, con filtro por tipo",
  "Ficha técnica del sensor seleccionado",
  "Control de capas y vista semitransparente",
  "Simulación visual del evento sísmico",
];

function GemeloDigital() {
  const [cargado, setCargado] = useState(false);
  return (
    <section data-nav-theme="dark" className="relative bg-[#0a0b0d] text-white py-20 sm:py-28 px-5 sm:px-8 overflow-hidden border-t border-white/10">
      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end mb-10">
          <Aparece className="max-w-3xl">
            <Eyebrow>5 · Gemelo digital</Eyebrow>
            <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-balance mb-5">
              Visor interactivo del espécimen
            </h3>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed">
              Modelo 3D del espécimen con su instrumentación. Cada sensor puede localizarse sobre la
              estructura y consultarse; las capas permiten aislar muros, losas, entrepiso, cimentación
              y mesa.
            </p>
          </Aparece>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-2 text-[14px] text-white/65">
            {FUNCIONES.map((f) => (
              <li key={f} className="pl-3 border-l-2 border-yellow">
                {f}
              </li>
            ))}
          </ul>
        </div>

        {cargado ? (
          <GemeloCasa3D />
        ) : (
          <button
            type="button"
            onClick={() => setCargado(true)}
            className="group relative w-full h-[460px] sm:h-[560px] lg:h-[640px] rounded-2xl overflow-hidden bg-black border border-white/10 cursor-pointer"
            aria-label="Cargar el visor 3D"
          >
            <div className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-60 transition-opacity" style={{ backgroundImage: "url(/projects/casa-lidar-antes-despues-poster.23081e6f.jpg)" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
            <div className="relative h-full flex flex-col items-center justify-center gap-4 text-center px-6">
              <span className="w-16 h-16 rounded-full bg-yellow text-black flex items-center justify-center group-hover:scale-105 transition-transform">
                <Box className="w-7 h-7" strokeWidth={1.6} />
              </span>
              <span className="text-xl sm:text-2xl font-semibold">Cargar el visor 3D</span>
              <span className="text-[13px] text-white/55">Modelo interactivo · aprox. 16 MB</span>
            </div>
          </button>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · Comparar                                                       */
/* ------------------------------------------------------------------ */

function Comparar() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useVideoWhenVisible(ref, videoRef, !reduce);
  return (
    <section ref={ref} data-nav-theme="dark" className="relative bg-black text-white pt-20 sm:pt-28 overflow-hidden border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Aparece className="max-w-3xl mb-10">
          <Eyebrow>6 · Levantamiento LiDAR</Eyebrow>
          <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-balance mb-5">
            Comparación del estado inicial y final
          </h3>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            La instrumentación describe la respuesta durante el evento; el levantamiento LiDAR documenta
            el estado de la estructura antes y después del ensayo. La comparación de las dos nubes de
            puntos registradas permite localizar y cuantificar los cambios geométricos, en un rango de 1
            a más de 10 cm.
          </p>
        </Aparece>
      </div>
      <div className="relative w-full aspect-[16/9] max-h-[85vh] bg-black">
        <div className="absolute inset-0 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: "url(/projects/casa-lidar-antes-despues-poster.23081e6f.jpg)" }} />
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-contain"
          autoPlay={!reduce}
          loop
          muted
          playsInline
          preload="metadata"
          poster="/projects/casa-lidar-antes-despues-poster.23081e6f.jpg"
        >
          <source src="/projects/casa-lidar-antes-despues.3c25c749.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lo que le pasó a la casa                                            */
/* ------------------------------------------------------------------ */

/** Tarjeta que se ilumina mientras el ciclo está en su tramo [desde, hasta]. */
function Fase({ p, desde, hasta, children }: { p: MotionValue<number>; desde: number; hasta: number; children: React.ReactNode }) {
  const opacity = useTransform(p, [desde - 0.02, desde, hasta, hasta + 0.02], [0.35, 1, 1, 0.35]);
  return (
    <motion.div style={{ opacity }} className="rounded-2xl bg-[#0a0b0d] text-white p-6">
      {children}
    </motion.div>
  );
}

function Fases() {
  const ref = useRef<HTMLElement>(null);
  const p = useReproducir(ref, 9);
  const durante = useTransform(p, [0.33, 0.66], [0, 1], { clamp: true });
  const despues = useTransform(p, [0.66, 0.8], [0, 1], { clamp: true });
  const pulso = useTransform(durante, (v) => Math.sin(v * Math.PI * 14) * 6 * Math.sin(v * Math.PI));
  const manchas: [number, number, number][] = [
    [28, 30, 7],
    [70, 26, 5],
    [62, 58, 9],
    [36, 66, 6],
    [80, 72, 4],
  ];
  const FASES = [
    { k: "Antes", f: "LiDAR", d: "Nube de puntos de referencia del espécimen sin ensayar." },
    { k: "Durante", f: "Instrumentación", d: "Registro y transmisión de la respuesta durante el ensayo." },
    { k: "Después", f: "LiDAR", d: "Nube de puntos posterior y mapa de cambios frente a la referencia." },
  ];
  return (
    <section ref={ref} className="bg-white py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Aparece className="max-w-3xl mb-12">
          <Eyebrow dark={false}>7 · Integración de resultados</Eyebrow>
          <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight text-black text-balance mb-5">
            Antes, durante y después del evento
          </h3>
          <p className="text-base sm:text-lg text-foreground-secondary leading-relaxed">
            La combinación de las tres fuentes permite reconstruir el comportamiento de la estructura:
            su condición inicial, su respuesta dinámica durante el ensayo y los cambios remanentes.
          </p>
        </Aparece>
        <div className="grid sm:grid-cols-3 gap-4">
          {FASES.map((f, i) => (
            <Fase key={f.k} p={p} desde={i / 3} hasta={(i + 1) / 3}>
              <svg viewBox="0 0 100 90" className="w-full h-40 mb-5">
                <rect x="10" y="84" width="80" height="3" rx="1.5" className="fill-white/20" />
                {i === 0 && <path d="M25 84 V20 H75 V84 M22 52 H78" className="stroke-white" strokeWidth="2" fill="none" />}
                {i === 1 && (
                  <motion.g style={{ x: pulso }}>
                    <path d="M25 84 V20 H75 V84 M22 52 H78" className="stroke-white" strokeWidth="2" fill="none" />
                    {[
                      [50, 18],
                      [50, 50],
                      [50, 82],
                    ].map(([x, y]) => (
                      <rect key={y} x={x - 3} y={y - 3} width="6" height="6" rx="1" className="fill-yellow" />
                    ))}
                  </motion.g>
                )}
                {i === 2 && (
                  <>
                    <path d="M25 84 V20 H75 V84 M22 52 H78" className="stroke-white/60" strokeWidth="2" fill="none" />
                    {manchas.map(([x, y, r], k) => (
                      <motion.circle key={k} cx={x} cy={y} r={r} className="fill-yellow" style={{ opacity: despues, scale: despues }} />
                    ))}
                  </>
                )}
              </svg>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-xl font-semibold">{f.k}</span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-yellow">{f.f}</span>
              </div>
              <p className="text-[14px] text-white/60 leading-relaxed">{f.d}</p>
            </Fase>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Replicable                                                          */
/* ------------------------------------------------------------------ */

function Silueta({ tipo }: { tipo: "puente" | "edificio" | "patrimonio" }) {
  const reduce = useReducedMotion();
  const puntos: Record<typeof tipo, [number, number][]> = {
    puente: [
      [40, 52],
      [100, 40],
      [160, 52],
    ],
    edificio: [
      [100, 22],
      [100, 52],
      [100, 82],
    ],
    patrimonio: [
      [100, 30],
      [70, 66],
      [130, 66],
    ],
  };
  return (
    <svg viewBox="0 0 200 110" className="w-full h-32">
      <rect x="0" y="104" width="200" height="3" className="fill-black/15" />
      {tipo === "puente" && (
        <path d="M10 60 H190 M10 60 Q100 0 190 60 M40 60 V104 M160 60 V104 M70 60 V36 M100 60 V30 M130 60 V36" className="stroke-black/70" strokeWidth="2.5" fill="none" />
      )}
      {tipo === "edificio" && (
        <path d="M70 104 V10 H130 V104 M70 40 H130 M70 70 H130 M85 10 V104 M115 10 V104" className="stroke-black/70" strokeWidth="2.5" fill="none" />
      )}
      {tipo === "patrimonio" && (
        <path d="M45 104 V58 H155 V104 M40 58 L100 22 L160 58 M100 22 V8 M93 14 H107 M85 104 V80 A15 15 0 0 1 115 80 V104" className="stroke-black/70" strokeWidth="2.5" fill="none" />
      )}
      {puntos[tipo].map(([x, y], i) => (
        <g key={i}>
          <motion.circle
            cx={x}
            cy={y}
            r={5}
            className="fill-yellow/40"
            animate={reduce ? undefined : { r: [5, 14], opacity: [0.8, 0] }}
            transition={{ duration: 1.8, delay: i * 0.4, repeat: Infinity }}
          />
          <rect x={x - 4} y={y - 4} width="8" height="8" rx="1.5" className="fill-yellow stroke-black/60" />
        </g>
      ))}
    </svg>
  );
}

function Replicable() {
  const CASOS = [
    { k: "Puentes", tipo: "puente" as const, d: "Seguimiento de la respuesta ante sismo, cargas de tráfico y deterioro en el tiempo." },
    { k: "Edificios", tipo: "edificio" as const, d: "Evaluación rápida del estado de la edificación después de un evento sísmico." },
    { k: "Patrimonio histórico", tipo: "patrimonio" as const, d: "Monitoreo no invasivo de estructuras de valor histórico y cultural." },
  ];
  const PASOS = ["Instrumentación", "Transmisión", "Reconstrucción", "Comparación"];
  return (
    <section className="bg-background-subtle py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Aparece className="max-w-3xl mb-12">
          <Eyebrow dark={false}>8 · Transferibilidad</Eyebrow>
          <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight text-black text-balance mb-5">
            Aplicación a otras estructuras
          </h3>
          <p className="text-base sm:text-lg text-foreground-secondary leading-relaxed">
            El procedimiento es independiente del espécimen: instrumentación de la estructura,
            transmisión remota de los datos, reconstrucción de la respuesta y comparación del estado
            antes y después de un evento. Es aplicable al monitoreo de salud estructural de otras
            tipologías.
          </p>
        </Aparece>
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {PASOS.map((s, i) => (
            <Aparece key={s} delay={i * 0.12} className="flex items-center gap-2">
              <span className="px-4 py-2 rounded-full bg-black text-white text-sm font-medium">
                <span className="text-yellow font-mono mr-2">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </span>
              {i < PASOS.length - 1 && <span className="w-6 h-px bg-black/25" />}
            </Aparece>
          ))}
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {CASOS.map((c, i) => (
            <Aparece key={c.k} delay={i * 0.1} className="p-6 rounded-2xl bg-white border border-border-soft">
              <Silueta tipo={c.tipo} />
              <div className="text-lg font-semibold text-black mt-4 mb-2">{c.k}</div>
              <p className="text-[14px] text-foreground-secondary leading-relaxed">{c.d}</p>
            </Aparece>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cierre                                                              */
/* ------------------------------------------------------------------ */

function Cierre() {
  return (
    <section data-nav-theme="dark" className="relative bg-[#0a0b0d] text-white py-20 sm:py-28 px-5 sm:px-8 overflow-hidden">
      <Cuadricula />
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(640px circle at 30% 40%, rgba(255,222,0,0.12), transparent 65%)" }} />
      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div>
          <Aparece>
            <Eyebrow>Publicación</Eyebrow>
            <h3 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-balance mb-5">
              Artículo en preparación
            </h3>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-8">
              El CIMOC y el Laboratorio SinergIA preparan un artículo con la metodología, los registros
              de la instrumentación y los resultados de la comparación LiDAR. El visor 3D permanece
              disponible para consulta.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-yellow text-black text-[15px] font-medium hover:bg-white transition-colors"
              >
                Abrir el visor 3D <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="#proyectos" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-[15px] font-medium hover:border-white transition-colors">
                Ver otros proyectos
              </a>
            </div>
            <div className="text-[12px] uppercase tracking-wider text-white/40 mb-3">Créditos</div>
            <dl className="grid sm:grid-cols-3 gap-4 text-[13px]">
              <div>
                <dt className="font-semibold">CIMOC</dt>
                <dd className="text-white/55">Espécimen, instrumentación y ensayo</dd>
              </div>
              <div>
                <dt className="font-semibold">Laboratorio CIAM</dt>
                <dd className="text-white/55">Mesa vibratoria</dd>
              </div>
              <div>
                <dt className="font-semibold">SinergIA</dt>
                <dd className="text-white/55">Transmisión, gemelo digital y LiDAR</dd>
              </div>
            </dl>
          </Aparece>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: easeApple }}
          className="relative mx-auto w-full max-w-xs aspect-[3/4] rounded-lg bg-white text-black p-6 shadow-[0_40px_90px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center justify-between mb-5">
            <FileText className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-yellow">En preparación</span>
          </div>
          <div className="h-2.5 w-4/5 rounded bg-black/80 mb-1.5" />
          <div className="h-2.5 w-3/5 rounded bg-black/80 mb-6" />
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="h-1.5 rounded bg-black/10 mb-2.5" style={{ width: `${70 + ((i * 37) % 30)}%` }} />
          ))}
          <div className="absolute bottom-5 left-6 right-6 text-[10px] text-black/50">CIMOC · SinergIA · Universidad de los Andes</div>
        </motion.div>
      </div>
    </section>
  );
}

export function HistoriaCasa() {
  return (
    <div>
      <Apertura />
      <DosEquipos />
      <CasaInstrumentada />
      <Conectar />
      <Reconstruir />
      <GemeloDigital />
      <Comparar />
      <Fases />
      <Replicable />
      <Cierre />
    </div>
  );
}
