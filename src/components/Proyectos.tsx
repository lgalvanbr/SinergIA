"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Map, Building2, Waves, Scan, ArrowRight, ChevronLeft, ChevronRight, Glasses, Building, House, ScanLine, Bus, Car, Route, Satellite, type LucideIcon } from "lucide-react";
import { easeApple } from "@/lib/motion";
import { AmbianceStage, type ProjectTheme } from "./projects/AmbianceStage";
import { InfraestructuraVisibleProject } from "./projects/InfraestructuraVisibleProject";
import { MesaVibratoria } from "./projects/MesaVibratoria";
import { GeodataRioSinu } from "./projects/GeodataRioSinu";
import { CiamAR } from "./projects/CiamAR";
import { HistoriaCasa } from "./mesa-vibratoria/HistoriaCasa";
import { ProyectoHub, type DatosHub } from "./projects/ProyectoHub";
import { DOCUMENTACION } from "./projects/documentacion";
import { FichaDocumentada } from "./projects/FichaDocumentada";
import { LogoProyecto } from "./projects/LogoProyecto";
import { FUNCIONES_VISOR } from "./projects/funcionesVisor";
import { PresentacionProyecto } from "./projects/PresentacionProyecto";
import { PROMOS } from "./projects/promos";

interface Project extends ProjectTheme {
  teaser: string;
  content: React.ReactNode;
  /** Línea de trabajo, para filtrar el índice. */
  linea: Linea;
  /** Escena SVG del hub: proyectos sin fotografía ni escenario propio. */
  ilustracion?: string;
}

const LINEAS = [
  "Modernización de infraestructura",
  "Planeación urbana",
  "Movilidad y ciudad",
  "Territorio y riesgo",
  "Captura de realidad y BIM",
] as const;
type Linea = (typeof LINEAS)[number];

type EntradaHub = Omit<DatosHub, "linea" | "titulo"> & { id: string; titulo: string; linea: Linea; teaser: string; icon: LucideIcon };

/** Herramientas publicadas en sinergiahub.cuadreb.com (dominios cuadreb.com). */
const HUB: EntradaHub[] = [
  {
    id: "workshop",
    titulo: "Workshop",
    linea: "Captura de realidad y BIM",
    icon: Glasses,
    teaser: "Revisión colaborativa de modelos BIM en realidad virtual.",
    url: "https://sinergiaworkshop.cuadreb.com/",
    ilustracion: "/projects/hub/workshop.svg",
    descripcion:
      "Revisión colaborativa de modelos BIM (IFC) en realidad virtual: observaciones, mediciones, vistas y voz entre quienes están en la sala.",
    etiquetas: ["Meta Quest", "Computador", "Celular y AR"],
    nota: "En las gafas: abrir el navegador de Meta Quest, escribir sinergiahub.cuadreb.com y entrar a Workshop.",
    cta: "Entrar a Workshop",
  },
  {
    id: "plan-parcial-wanchaq",
    titulo: "Plan Parcial Wanchaq",
    linea: "Planeación urbana",
    icon: Building,
    teaser: "Modelo urbano 3D de Wanchaq, Cusco, con intervenciones por lote y tránsito.",
    url: "https://sinergiawanchaq.cuadreb.com/",
    ilustracion: "/projects/hub/wanchaq.svg",
    descripcion:
      "Modelo urbano 3D de Wanchaq, Cusco (Av. de la Cultura): capas del mapa, intervenciones por lote, simulación de tránsito, misiones y finanzas del plan.",
    etiquetas: ["Modelo urbano 3D", "Simulación de tránsito", "Computador y celular"],
    nota: "En el celular, girar la pantalla en horizontal para planificar.",
    cta: "Entrar a Plan Parcial Wanchaq",
  },
  {
    id: "plan-parcial-teusaquillo",
    titulo: "Plan Parcial Teusaquillo",
    linea: "Planeación urbana",
    icon: House,
    teaser: "El simulador de plan parcial en el corredor de la Av. Caracas, entre las calles 26 y 45.",
    url: "https://sinergiawanchaq.cuadreb.com/bogota/",
    ilustracion: "/projects/hub/teusaquillo.svg",
    descripcion:
      "El simulador del Plan Parcial aplicado en Bogotá: el corredor de la Av. Caracas entre las calles 26 y 45, con la Línea 1 del Metro.",
    etiquetas: ["Modelo urbano 3D", "Bogotá", "Computador y celular"],
    nota: "En el celular, girar la pantalla en horizontal para planificar.",
    cta: "Entrar a Plan Parcial Teusaquillo",
  },
  {
    id: "modelos-lidar",
    titulo: "Modelos LiDAR",
    linea: "Captura de realidad y BIM",
    icon: ScanLine,
    teaser: "Escaneos LiDAR del laboratorio, la mesa vibratoria y el campus en el navegador.",
    url: "https://sinergialidar.cuadreb.com/",
    ilustracion: "/projects/hub/lidar.svg",
    descripcion:
      "Escaneos LiDAR del Laboratorio GeoIngenIA, la mesa vibratoria (antes y después), Colivri y un edificio: modelos 3D, nubes de puntos y escenas por cuadrículas en el navegador.",
    etiquetas: ["LiDAR", "Nube de puntos", "Modelos 3D"],
    nota: "Las escenas son pesadas; se recomienda una buena conexión.",
    cta: "Entrar a Modelos LiDAR",
  },
  {
    id: "mapa-sistema-bogota",
    titulo: "Mapa del sistema de Bogotá",
    linea: "Movilidad y ciudad",
    icon: Bus,
    teaser: "Rutas SITP, Metro L1 y corredores con datos abiertos verificados.",
    url: "https://sinergiabogota.cuadreb.com/",
    ilustracion: "/projects/hub/bogota-sistema.svg",
    descripcion:
      "Rutas SITP, Metro L1 y corredores (Av. 68, Av. Cali, NQS Sur) con datos abiertos verificados: solapamiento, IPK, oferta, demanda y macrozonas.",
    etiquetas: ["Transporte público", "Análisis de rutas", "Computador"],
    cta: "Entrar al mapa de Bogotá",
  },
  {
    id: "bogota-3d",
    titulo: "Bogotá 3D",
    linea: "Movilidad y ciudad",
    icon: Building2,
    teaser: "1,77 millones de construcciones del Catastro en 3D, en el navegador.",
    url: "https://sinergiabogota3d.cuadreb.com/",
    ilustracion: "/projects/hub/bogota-3d.svg",
    descripcion:
      "La ciudad en 3D en el navegador: 1,77 millones de construcciones del Catastro con su número de pisos, terreno, vías, parques, árboles y tráfico.",
    etiquetas: ["Ciudad 3D", "Catastro", "Computador y celular"],
    cta: "Entrar a Bogotá 3D",
  },
  {
    id: "trafico-emisiones",
    titulo: "Tráfico y emisiones",
    linea: "Movilidad y ciudad",
    icon: Car,
    teaser: "Conteo vehicular con visión por computador y emisiones estimadas.",
    url: "https://sinergiavialab.cuadreb.com/",
    ilustracion: "/projects/hub/trafico-emisiones.svg",
    descripcion:
      "Conteo de vehículos con visión por computador sobre video de vías de Bogotá, emisiones estimadas por vehículo y revisión humana de las detecciones.",
    etiquetas: ["Visión por computador", "Emisiones", "Solo lectura"],
    cta: "Entrar a Tráfico y emisiones",
  },
  {
    id: "via-sumapaz",
    titulo: "Vía Sumapaz: Bogotá–Girardot",
    linea: "Territorio y riesgo",
    icon: Route,
    teaser: "Estudio del corredor Bogotá–Girardot: relieve, lluvia y línea del tiempo.",
    url: "https://sinergiasumapaz.cuadreb.com/",
    ilustracion: "/projects/hub/via-sumapaz.svg",
    descripcion:
      "Estudio independiente del corredor Bogotá–Girardot (ruta 40): documentos, relieve, lluvia, imágenes y línea del tiempo.",
    etiquetas: ["Corredor vial", "Relieve y lluvia", "Computador y celular"],
    cta: "Entrar a Vía Sumapaz",
  },
  {
    id: "visor-via-sumapaz",
    titulo: "Visor de la Vía Sumapaz",
    linea: "Territorio y riesgo",
    icon: Satellite,
    teaser: "Sentinel-2, geología, drenaje y lluvia del macizo que cruza el corredor.",
    url: "https://sinergiaconcesion.cuadreb.com/",
    ilustracion: "/projects/hub/visor-sumapaz.svg",
    descripcion:
      "Imágenes Sentinel-2, geología, red de drenaje, cuencas y cicatrices del macizo que cruza el corredor; cruces de agua y lluvia mensual.",
    etiquetas: ["Sentinel-2", "Drenaje", "Mapa"],
    cta: "Entrar al visor",
  },
];

function crearHub(h: EntradaHub, i: number): Project {
  return {
    id: h.id,
    index: String(5 + i).padStart(2, "0"),
    eyebrow: h.linea,
    linea: h.linea,
    title: h.titulo,
    status: "En línea",
    teaser: h.teaser,
    icon: h.icon,
    glowPosition: "50% 40%",
    iconPosition: "-right-12 -bottom-14",
    ilustracion: h.ilustracion,
    content: <ProyectoHub d={{ ...h, linea: h.linea, titulo: h.titulo }} />,
  };
}

const todos: Project[] = [
  {
    id: "infraestructura-visible",
    linea: "Modernización de infraestructura",
    index: "01",
    eyebrow: "Modernización de infraestructura",
    title: "Infraestructura Visible",
    status: "Prototipo funcional",
    teaser: "Mapas interactivos de infraestructura y datos socioeconómicos de Colombia, departamento por departamento.",
    icon: Map,
    glowPosition: "30% 40%",
    iconPosition: "-right-14 -bottom-14 sm:-right-10 sm:-bottom-16",
    imageSrc: "/projects/infraestructura-visible-poster.67f0911e.jpg",
    content: <InfraestructuraVisibleProject />,
  },
  {
    id: "mesa-vibratoria",
    linea: "Modernización de infraestructura",
    index: "02",
    eyebrow: "Modernización de infraestructura",
    title: "Mesa Vibratoria",
    status: "Prototipo funcional",
    teaser: "Monitoreo remoto, gemelo digital y LiDAR de una vivienda ensayada por el CIMOC en la mesa vibratoria.",
    icon: Building2,
    glowPosition: "25% 75%",
    iconPosition: "-right-12 -bottom-16 sm:-right-8 sm:-bottom-20",
    mediaSrc: "/projects/mesa-vibratoria.2d8b0b7c.mp4",
    posterSrc: "/projects/mesa-vibratoria-poster.aede8723.jpg",
    content: <MesaVibratoria />,
  },
  {
    id: "geodata-rio-sinu",
    linea: "Territorio y riesgo",
    index: "03",
    eyebrow: "Recursos y riesgo ambiental",
    title: "Geodata Río Sinú",
    status: "Prototipo funcional",
    teaser: "Mapa 3D de la cuenca del río Sinú, con perfiles de elevación y capas hidrográficas.",
    icon: Waves,
    glowPosition: "75% 25%",
    iconPosition: "-left-10 -bottom-16 sm:-left-6 sm:-bottom-20",
    imageSrc: "/projects/rio-sinu.e66f7ba4.jpg",
    content: <GeodataRioSinu />,
  },
  {
    id: "ciamar",
    linea: "Captura de realidad y BIM",
    index: "04",
    eyebrow: "Modernización de infraestructura",
    title: "ciamAR",
    status: "En desarrollo",
    teaser: "Modelos del Laboratorio Sísmico CIAM en realidad aumentada, vía código QR.",
    icon: Scan,
    glowPosition: "50% 30%",
    iconPosition: "right-1/2 translate-x-1/2 -bottom-20",
    imageSrc: "/projects/ciamar.4b6858cd.jpg",
    content: <CiamAR />,
  },
  ...HUB.map(crearHub),
];

/** Proyectos ocultos mientras se terminan; sus datos se conservan. */
const OCULTOS = new Set(["ciamar", "infraestructura-visible"]);

// Numeración según el orden visible.
const projects: Project[] = todos
  .filter((p) => !OCULTOS.has(p.id))
  .map((p, i) => ({ ...p, index: String(i + 1).padStart(2, "0") }));

const colorDe = (p: Project) => DOCUMENTACION[p.id]?.color ?? "#ffde00";
const imagenDe = (p: Project) => p.ilustracion ?? p.imageSrc ?? p.posterSrc ?? "";

/** Tarjeta del índice: imagen propia, número, categoría y estado. */
function TarjetaProyecto({ p, activo, onSelect }: { p: Project; activo: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={activo}
      aria-controls="proyecto-contenido"
      onClick={onSelect}
      className="group relative shrink-0 w-[72%] sm:w-auto snap-start aspect-[4/5] sm:aspect-[4/3] rounded-2xl overflow-hidden text-left bg-black cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black"
    >
      {p.ilustracion ? (
        <div
          className={`absolute inset-0 bg-[#141719] bg-no-repeat bg-[length:92%] bg-[center_30%] transition-all duration-500 ${
            activo ? "scale-105 opacity-100" : "opacity-55 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
          }`}
          style={{ backgroundImage: `url(${p.ilustracion})` }}
        />
      ) : (
        <div
          className={`absolute inset-0 bg-cover bg-center transition-all duration-500 ${
            activo ? "scale-105 grayscale-0 brightness-75" : "grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-75 group-hover:scale-105"
          }`}
          style={{ backgroundImage: `url(${imagenDe(p)})` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
      <div className="relative h-full flex flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="flex items-center gap-2.5">
            <LogoProyecto id={p.id} color={colorDe(p)} size={34} className={activo ? "" : "opacity-80 group-hover:opacity-100"} />
            <span className="font-mono text-sm text-white/60">{p.index}</span>
          </span>
        </div>
        <div>
          <span className="block text-[11px] font-medium uppercase tracking-wider text-white/55 mb-2">{p.linea}</span>
          <span className="block text-xl font-semibold text-white leading-tight mb-2">{p.title}</span>
          <span
            className={`block text-[13px] leading-relaxed text-white/70 transition-all duration-300 ${
              activo ? "max-h-24 opacity-100" : "max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100"
            } overflow-hidden`}
          >
            {p.teaser}
          </span>
        </div>
      </div>
      {activo && <motion.span layoutId="proyecto-activo" className="absolute inset-x-0 bottom-0 h-1" style={{ backgroundColor: colorDe(p) }} />}
    </button>
  );
}

/** Barra que acompaña la lectura: posición, anterior/siguiente y salto directo. */
function BarraProyecto({
  activo,
  onIr,
}: {
  activo: Project;
  onIr: (id: string) => void;
}) {
  const i = projects.findIndex((p) => p.id === activo.id);
  const anterior = projects[(i - 1 + projects.length) % projects.length];
  const siguiente = projects[(i + 1) % projects.length];
  return (
    <div className="hidden md:block sticky top-16 z-40 bg-white/85 backdrop-blur-md border-y border-black/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center gap-4">
        <span className="font-mono text-[13px] text-foreground-secondary tabular-nums shrink-0">
          {activo.index} / {String(projects.length).padStart(2, "0")}
        </span>
        <LogoProyecto id={activo.id} color={colorDe(activo)} size={28} />
        <span className="text-[15px] font-semibold text-black truncate">{activo.title}</span>
        <div className="hidden md:flex items-center gap-1 ml-4" aria-label="Ir a otro proyecto">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onIr(p.id)}
              title={p.title}
              aria-label={p.title}
              className="px-1 py-3 cursor-pointer"
            >
              <span
                className={`block h-1 rounded-full transition-all ${p.id === activo.id ? "w-7" : "w-3 opacity-30 hover:opacity-70"}`}
                style={{ backgroundColor: colorDe(p) }}
              />
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onIr(anterior.id)}
            title={`Anterior: ${anterior.title}`}
            aria-label={`Proyecto anterior: ${anterior.title}`}
            className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center hover:border-black transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onIr(siguiente.id)}
            className="h-9 pl-4 pr-3 rounded-full bg-black text-white text-[13px] font-medium flex items-center gap-1 hover:bg-black/80 transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">{siguiente.title}</span>
            <span className="sm:hidden">Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** Navegador inferior en el teléfono: logos de todos los proyectos para saltar con el pulgar. */
function NavegadorMovil({ activo, onIr }: { activo: Project; onIr: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Mantiene el logo activo a la vista cuando cambia el proyecto.
  useEffect(() => {
    const caja = ref.current;
    const el = caja?.querySelector<HTMLElement>(`[data-id="${activo.id}"]`);
    if (caja && el) caja.scrollTo({ left: el.offsetLeft - caja.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [activo.id]);
  return (
    <nav
      aria-label="Cambiar de proyecto"
      className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-white/92 backdrop-blur-md border-t border-black/10 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="px-4 pt-1.5 text-[11px] font-medium text-foreground-secondary truncate">
        <span className="font-mono mr-1.5">{activo.index}</span>
        {activo.title}
      </div>
      <div ref={ref} className="relative flex gap-2 overflow-x-auto px-4 pt-1.5 pb-2.5 [scrollbar-width:none] snap-x">
        {projects.map((p) => {
          const on = p.id === activo.id;
          return (
            <button
              key={p.id}
              data-id={p.id}
              type="button"
              onClick={() => onIr(p.id)}
              aria-label={p.title}
              aria-current={on ? "true" : undefined}
              className="relative shrink-0 snap-center rounded-[30%] p-0.5 cursor-pointer transition-transform active:scale-95"
              style={{ boxShadow: on ? `0 0 0 2px ${colorDe(p)}` : undefined }}
            >
              <LogoProyecto id={p.id} color={colorDe(p)} size={40} className={on ? "" : "opacity-75"} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/** Cierre de cada proyecto: invitación al siguiente, con su imagen. */
function SiguienteProyecto({ activo, onIr }: { activo: Project; onIr: (id: string) => void }) {
  const i = projects.findIndex((p) => p.id === activo.id);
  const sig = projects[(i + 1) % projects.length];
  return (
    <button
      type="button"
      onClick={() => onIr(sig.id)}
      data-nav-theme="dark"
      className="group relative block w-full h-[46vh] min-h-[320px] overflow-hidden bg-black text-left cursor-pointer"
    >
      <div
        className="absolute inset-0 bg-cover bg-center grayscale brightness-[0.35] group-hover:grayscale-0 group-hover:brightness-50 group-hover:scale-105 transition-all duration-700"
        style={{ backgroundImage: `url(${imagenDe(sig)})` }}
      />
      <div className="relative h-full max-w-6xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-12 sm:pb-16">
        <span className="flex items-center gap-3 mb-4">
          <LogoProyecto id={sig.id} color={colorDe(sig)} size={40} />
          <span className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: colorDe(sig) }}>
            Siguiente proyecto · {sig.index}
          </span>
        </span>
        <span className="flex items-end justify-between gap-6">
          <span className="text-4xl sm:text-6xl font-semibold tracking-tight text-white">{sig.title}</span>
          <span
            className="shrink-0 w-14 h-14 rounded-full text-white flex items-center justify-center group-hover:translate-x-1 transition-transform"
            style={{ backgroundColor: colorDe(sig) }}
          >
            <ArrowRight className="w-6 h-6" />
          </span>
        </span>
        <span className="mt-3 text-base text-white/65 max-w-xl">{sig.teaser}</span>
      </div>
    </button>
  );
}

export function Proyectos() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const [linea, setLinea] = useState<Linea | "todas">("todas");
  const active = projects.find((p) => p.id === activeId) ?? projects[0];
  const visibles = linea === "todas" ? projects : projects.filter((p) => p.linea === linea);
  const contenidoRef = useRef<HTMLDivElement>(null);
  // La Mesa Vibratoria se cuenta como relato a todo el ancho, en lugar del
  // escenario y la ficha de los demás proyectos.
  const conHistoria = active.id === "mesa-vibratoria";

  // Enlace directo: /proyectos#mesa-vibratoria abre ese proyecto.
  useEffect(() => {
    const leer = () => {
      const id = window.location.hash.slice(1);
      if (projects.some((p) => p.id === id)) setActiveId(id);
    };
    leer();
    window.addEventListener("hashchange", leer);
    return () => window.removeEventListener("hashchange", leer);
  }, []);

  const seleccionar = (id: string, desplazar = false) => {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
    if (desplazar) contenidoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <section id="proyectos" className="relative pt-24 sm:pt-32 pb-10 sm:pb-12 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl font-semibold text-black tracking-tight text-balance mb-5">
                Proyectos del laboratorio
              </h1>
              <p className="text-lg text-foreground-secondary leading-relaxed">
                Portafolio de iniciativas aplicadas del laboratorio y del Laboratorio CIAM, del
                Departamento de Ingeniería Civil y Ambiental.
              </p>
            </div>
            <span className="font-mono text-sm text-foreground-secondary shrink-0">
              {String(projects.length).padStart(2, "0")} proyectos
            </span>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-5">
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap" role="group" aria-label="Filtrar por línea de trabajo">
            {(["todas", ...LINEAS.filter((l) => projects.some((p) => p.linea === l))] as const).map((l) => {
              const n = l === "todas" ? projects.length : projects.filter((p) => p.linea === l).length;
              const on = linea === l;
              return (
                <button
                  key={l}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setLinea(l)}
                  className={`shrink-0 h-9 px-4 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                    on ? "bg-black text-white border-black" : "bg-white text-black border-border-soft hover:border-black"
                  }`}
                >
                  {l === "todas" ? "Todos" : l}
                  <span className={`ml-2 font-mono text-[11px] ${on ? "text-yellow" : "text-foreground-secondary"}`}>{n}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div
          role="tablist"
          aria-label="Proyectos del laboratorio"
          className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-5 px-5 sm:px-8 max-w-6xl mx-auto pb-2 [scrollbar-width:none]"
        >
          {visibles.map((p) => (
            <TarjetaProyecto key={p.id} p={p} activo={p.id === activeId} onSelect={() => seleccionar(p.id)} />
          ))}
        </div>
      </section>

      <BarraProyecto activo={active} onIr={(id) => seleccionar(id, true)} />

      <div id="proyecto-contenido" ref={contenidoRef} role="tabpanel" aria-label={active.title} className="scroll-mt-32">
        {conHistoria ? (
          <HistoriaCasa />
        ) : DOCUMENTACION[active.id] && FUNCIONES_VISOR[active.id] ? (
          <PresentacionProyecto
            key={active.id}
            id={active.id}
            titulo={active.title}
            linea={active.linea}
            doc={DOCUMENTACION[active.id]}
            funciones={FUNCIONES_VISOR[active.id]}
            promo={PROMOS[active.id]}
            cta={HUB.find((h) => h.id === active.id)?.cta}
          />
        ) : DOCUMENTACION[active.id] ? (
          <div className="bg-white px-5 sm:px-8 pt-12 pb-24 sm:pb-32">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: easeApple }}
              className="max-w-5xl mx-auto"
            >
              <FichaDocumentada
                id={active.id}
                titulo={active.title}
                linea={active.linea}
                doc={DOCUMENTACION[active.id]}
                ilustracion={active.ilustracion}
                imagen={active.imageSrc}
                cta={HUB.find((h) => h.id === active.id)?.cta}
              />
            </motion.div>
          </div>
        ) : (
          <div className="bg-white px-5 sm:px-8 pt-10 pb-24 sm:pb-32">
            <div className="max-w-4xl mx-auto">
              <AmbianceStage project={active} />
              <div className="mt-10 p-6 sm:p-10 rounded-2xl bg-background-subtle border border-border-soft">{active.content}</div>
            </div>
          </div>
        )}
      </div>

      <SiguienteProyecto activo={active} onIr={(id) => seleccionar(id, true)} />
      <NavegadorMovil activo={active} onIr={(id) => seleccionar(id, true)} />
      {/* Espacio para que el navegador inferior no tape el final en el teléfono. */}
      <div className="h-24 md:hidden" aria-hidden />
    </div>
  );
}
