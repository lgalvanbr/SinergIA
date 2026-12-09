"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { easeApple } from "@/lib/motion";
import { useVideoWhenVisible } from "@/lib/useVideoWhenVisible";
import { LogoProyecto } from "./LogoProyecto";
import type { Documentacion } from "./documentacion";

/**
 * Ficha de documentación de un proyecto, en el color propio del proyecto:
 * encabezado con su logo, el video del visor (o su ilustración), propósito,
 * filosofía de diseño, funciones, datos y tecnología.
 */
export function FichaDocumentada({
  id,
  titulo,
  linea,
  estado,
  doc,
  ilustracion,
  imagen,
  cta,
}: {
  id: string;
  titulo: string;
  linea: string;
  estado: string;
  doc: Documentacion;
  ilustracion?: string;
  imagen?: string;
  cta?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useVideoWhenVisible(ref, videoRef, !!doc.video && !reduce);
  const c = doc.color;

  return (
    <div ref={ref} className="space-y-12">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        <LogoProyecto id={id} color={c} size={64} />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] mb-1">
            <span className="font-semibold uppercase tracking-wider" style={{ color: c }}>
              {linea}
            </span>
            <span className="text-foreground-secondary">· {estado}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-black">{titulo}</h2>
        </div>
        {doc.url && (
          <a
            href={doc.url}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-center inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-[14px] font-medium hover:opacity-90 transition-opacity"
            style={{ backgroundColor: c }}
          >
            {cta ?? "Abrir el visor"} <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>

      {/* Video o imagen del visor */}
      <figure>
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#111316] ring-1 ring-black/10">
          {doc.video ? (
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay={!reduce}
              muted
              loop
              playsInline
              controls
              preload="metadata"
              poster={doc.video.poster}
            >
              <source src={doc.video.src} type="video/mp4" />
            </video>
          ) : ilustracion ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={ilustracion} alt="" className="absolute inset-0 w-full h-full object-contain p-6 sm:p-10" />
          ) : imagen ? (
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${imagen})` }} />
          ) : null}
          <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: c }} />
        </div>
        {doc.video && <figcaption className="mt-3 text-[13px] text-foreground-secondary">{doc.video.descripcion}</figcaption>}
      </figure>

      {/* Propósito */}
      <div className="grid md:grid-cols-[1fr_16rem] gap-8">
        <div>
          <h3 className="text-sm font-semibold text-black mb-3">Propósito</h3>
          <p className="text-[17px] sm:text-lg text-black/80 leading-relaxed">{doc.proposito}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-black mb-3">Para quién</h3>
          <p className="text-[15px] text-foreground-secondary leading-relaxed">{doc.publico}</p>
        </div>
      </div>

      {/* Filosofía de diseño */}
      <div>
        <h3 className="text-sm font-semibold text-black mb-4">Filosofía de diseño</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {doc.filosofia.map((f, i) => (
            <motion.div
              key={f.titulo}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: easeApple }}
              className="p-5 rounded-xl bg-white border border-border-soft"
              style={{ borderTop: `3px solid ${c}` }}
            >
              <div className="text-[15px] font-semibold text-black mb-2">{f.titulo}</div>
              <p className="text-[14px] text-foreground-secondary leading-relaxed">{f.texto}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Funciones, datos y tecnología */}
      <div className="grid md:grid-cols-[1.3fr_1fr] gap-10">
        <div>
          <h3 className="text-sm font-semibold text-black mb-4">Qué permite hacer</h3>
          <ul className="space-y-2.5">
            {doc.funciones.map((f) => (
              <li key={f} className="text-[15px] text-foreground-secondary leading-relaxed pl-4 border-l-2" style={{ borderColor: c }}>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-semibold text-black mb-4">Datos y fuentes</h3>
            <ul className="space-y-2">
              {doc.datos.map((d) => (
                <li key={d} className="text-[14px] text-foreground-secondary leading-relaxed flex gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: c }} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-black mb-3">Tecnología</h3>
            <div className="flex flex-wrap gap-2">
              {doc.tecnologia.map((t) => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-border-strong text-foreground-secondary">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
