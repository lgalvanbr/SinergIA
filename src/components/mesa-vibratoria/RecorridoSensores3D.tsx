"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { Pause, Play } from "lucide-react";
import { easeApple } from "@/lib/motion";
import { CAMARA_INICIAL, Cargando, Modelo, OBJETIVO_INICIAL, type EstadoEscena, type Sensor, type TipoSensor } from "./GemeloCasa3D";

/**
 * Recorrido guiado por la instrumentación sobre el modelo 3D real de la casa.
 * La cámara viaja sola entre vistas; en cada una se aíslan los sensores de un
 * tipo, se hacen latir y un texto explica qué miden. Avanza por tiempo
 * mientras la sección está en pantalla; los botones con isotipos permiten ir
 * directo a cada paso (y pausan el avance automático).
 */

type Paso = {
  id: string;
  titulo: string;
  texto: (n: Record<TipoSensor | "total", number>) => string;
  tipos: TipoSensor[];
  rayosX: boolean;
  camara: [number, number, number];
  objetivo: [number, number, number];
  giro?: boolean;
};

const PASOS: Paso[] = [
  {
    id: "especimen",
    titulo: "El espécimen",
    texto: () =>
      "Vivienda de dos pisos con muros de mampostería, losas de concreto y entrepiso en sistema Placa Fácil, construida por el CIMOC sobre la plataforma de la mesa vibratoria del Laboratorio CIAM.",
    tipos: [],
    rayosX: false,
    camara: [10.5, 6.5, 6.5],
    objetivo: [2.4, 3.2, -2.9],
    giro: true,
  },
  {
    id: "acelerometros",
    titulo: "Acelerómetros",
    texto: (n) =>
      `${n.acelerometro} acelerómetros distribuidos en la base, a media altura y en la parte superior de cada piso y en la cubierta. Registran la respuesta dinámica de cada nivel y permiten estimar la amplificación en altura.`,
    tipos: ["acelerometro"],
    rayosX: true,
    camara: [-6.5, 6.2, 3.5],
    objetivo: [2.4, 3.6, -2.9],
  },
  {
    id: "verticales",
    titulo: "LVDT verticales",
    texto: (n) =>
      `${n["lvdt-vertical"]} LVDT verticales en los bordes de dos muros por piso. Miden el desplazamiento relativo vertical del panel: levantamiento y deformación por flexión.`,
    tipos: ["lvdt-vertical"],
    rayosX: true,
    camara: [3.4, 3.8, 5.2],
    objetivo: [3.1, 3.4, -0.75],
  },
  {
    id: "diagonales",
    titulo: "LVDT diagonales",
    texto: (n) =>
      `${n["lvdt-diagonal"]} LVDT dispuestos en X sobre los mismos paneles. La diferencia entre ambas diagonales permite estimar la distorsión por cortante del muro.`,
    tipos: ["lvdt-diagonal"],
    rayosX: true,
    camara: [2.2, 2.6, 3.6],
    objetivo: [3.1, 2.3, -0.75],
  },
  {
    id: "conjunto",
    titulo: "Instrumentación completa",
    texto: (n) =>
      `${n.total} instrumentos en total. En conjunto describen el movimiento de cada nivel y la deformación de los muros durante el ensayo.`,
    tipos: ["acelerometro", "lvdt-vertical", "lvdt-diagonal"],
    rayosX: true,
    camara: [8.5, 9, 8.5],
    objetivo: [2.4, 3.4, -2.9],
    giro: true,
  },
];
const DURACION_PASO = 7;

const T = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ISOTIPOS: Record<string, React.ReactNode> = {
  especimen: <g {...T}><path d="M5 20V9l7-5 7 5v11zM5 14h14M10 20v-4h4v4" /></g>,
  acelerometros: <g {...T}><rect x="8" y="3" width="8" height="8" rx="1.5" /><path d="M2 17h3l2-3 3 6 3-6 3 4 2-1h4" /></g>,
  verticales: <g {...T}><path d="M12 3v18M9 6l3-3 3 3M9 18l3 3 3-3" /><path d="M6 3h12M6 21h12" opacity=".4" /></g>,
  diagonales: <g {...T}><rect x="4" y="4" width="16" height="16" rx="1" opacity=".4" /><path d="M5 19L19 5M5 5l14 14" /></g>,
  conjunto: <g {...T}><path d="M5 20V9l7-5 7 5v11z" opacity=".5" /><circle cx="9" cy="12" r="1.4" fill="currentColor" /><circle cx="15" cy="12" r="1.4" fill="currentColor" /><circle cx="12" cy="17" r="1.4" fill="currentColor" /><circle cx="12" cy="8" r="1.4" fill="currentColor" /></g>,
};
const CORTO: Record<string, string> = { especimen: "Espécimen", acelerometros: "Acelerómetros", verticales: "LVDT verticales", diagonales: "LVDT diagonales", conjunto: "Todo" };

function Viaje({ paso, reduce }: { paso: Paso; reduce: boolean }) {
  const { camera } = useThree();
  const objetivo = useRef(OBJETIVO_INICIAL.clone());
  const angulo = useRef(0);
  useFrame((_, dt) => {
    const destino = new THREE.Vector3(...paso.camara);
    const meta = new THREE.Vector3(...paso.objetivo);
    if (paso.giro && !reduce) {
      // Órbita lenta alrededor del objetivo, a la distancia de la vista.
      angulo.current += dt * 0.12;
      const rel = destino.clone().sub(meta);
      rel.applyAxisAngle(new THREE.Vector3(0, 1, 0), angulo.current);
      destino.copy(meta).add(rel);
    } else {
      angulo.current = 0;
    }
    const k = reduce ? 1 : 1 - Math.pow(0.001, dt * 1.4);
    camera.position.lerp(destino, k);
    objetivo.current.lerp(meta, k);
    camera.lookAt(objetivo.current);
  });
  return null;
}

export function RecorridoSensores3D() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const cerca = useInView(ref, { margin: "600px 0px", once: true });
  const visible = useInView(ref, { amount: 0.4 });
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(reduce);
  const [conteo, setConteo] = useState<Record<TipoSensor | "total", number>>({
    acelerometro: 17,
    "lvdt-vertical": 8,
    "lvdt-diagonal": 8,
    total: 33,
  });
  const paso = PASOS[i];

  useEffect(() => {
    if (!visible || pausa) return;
    const t = setTimeout(() => setI((n) => (n + 1) % PASOS.length), DURACION_PASO * 1000);
    return () => clearTimeout(t);
  }, [visible, pausa, i]);

  const estado = useMemo<EstadoEscena>(
    () => ({
      capas: { muros: true, losas: true, entrepiso: true, escalera: true, cimentacion: true, mesa: true },
      tipos: {
        acelerometro: paso.tipos.includes("acelerometro"),
        "lvdt-vertical": paso.tipos.includes("lvdt-vertical"),
        "lvdt-diagonal": paso.tipos.includes("lvdt-diagonal"),
      },
      rayosX: paso.rayosX,
      sismo: false,
      seleccion: null,
      pulso: paso.tipos.length > 0 && paso.tipos.length < 3,
    }),
    [paso]
  );

  const alCargar = useCallback(
    (s: Sensor[]) =>
      setConteo({
        acelerometro: s.filter((x) => x.tipo === "acelerometro").length,
        "lvdt-vertical": s.filter((x) => x.tipo === "lvdt-vertical").length,
        "lvdt-diagonal": s.filter((x) => x.tipo === "lvdt-diagonal").length,
        total: s.length,
      }),
    []
  );

  return (
    <div ref={ref} className="relative w-full h-[78vh] min-h-[520px] max-h-[860px] bg-gradient-to-b from-[#16181b] to-[#0a0b0d]">
      {cerca && (
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: CAMARA_INICIAL.toArray(), fov: 36, near: 0.1, far: 200 }}
          fallback={<div className="h-full flex items-center justify-center text-sm text-white/60">Este navegador no tiene WebGL disponible.</div>}
        >
          <hemisphereLight args={["#ffffff", "#3a3a3a", 0.9]} />
          <directionalLight position={[8, 14, 6]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
          <directionalLight position={[-6, 6, -8]} intensity={0.4} />
          <Suspense fallback={<Cargando />}>
            <Modelo estado={estado} onSensores={alCargar} />
            <ContactShadows position={[2.4, 0, -2.9]} scale={16} blur={2.4} opacity={0.5} far={8} />
          </Suspense>
          <Viaje paso={paso} reduce={reduce} />
        </Canvas>
      )}

      {/* Navegación por pasos con isotipos */}
      <div className="absolute inset-x-0 top-0 z-10 pt-4 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Pasos del recorrido">
          {PASOS.map((p, k) => {
            const on = k === i;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={on}
                title={p.titulo}
                onClick={() => {
                  setI(k);
                  setPausa(true);
                }}
                className={`shrink-0 h-11 pl-2.5 pr-2.5 sm:pr-4 rounded-full flex items-center gap-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                  on ? "bg-yellow text-black border-yellow" : "bg-black/55 text-white border-white/20 hover:border-white backdrop-blur"
                }`}
              >
                <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden>
                  {ISOTIPOS[p.id]}
                </svg>
                <span className={on ? "inline" : "hidden sm:inline"}>{CORTO[p.id]}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setPausa((v) => !v)}
            aria-label={pausa ? "Reanudar recorrido automático" : "Pausar recorrido automático"}
            title={pausa ? "Recorrido automático" : "Pausar"}
            className="shrink-0 ml-auto w-11 h-11 rounded-full border border-white/25 bg-black/55 text-white flex items-center justify-center hover:border-white backdrop-blur cursor-pointer"
          >
            {pausa ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Texto del paso */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-24 pb-6 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end gap-5 sm:gap-10">
          <div className="flex-1 max-w-2xl min-h-[8.5rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={paso.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45, ease: easeApple }}
              >
                <div className="text-[12px] font-semibold uppercase tracking-wider text-yellow mb-2">
                  {String(i + 1).padStart(2, "0")} / {String(PASOS.length).padStart(2, "0")}
                </div>
                <h4 className="text-2xl sm:text-3xl font-semibold text-white mb-2">{paso.titulo}</h4>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">{paso.texto(conteo)}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
