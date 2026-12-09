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
 * mientras la sección está en pantalla; los puntos permiten saltar de paso.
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
    const k = reduce ? 1 : 1 - Math.pow(0.001, dt * 0.45);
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
          <div className="pointer-events-auto flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPausa((p) => !p)}
              aria-label={pausa ? "Reanudar recorrido" : "Pausar recorrido"}
              className="w-9 h-9 rounded-full border border-white/25 text-white flex items-center justify-center hover:border-white cursor-pointer"
            >
              {pausa ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <div className="flex gap-1.5" role="tablist" aria-label="Pasos del recorrido">
              {PASOS.map((p, k) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  aria-label={p.titulo}
                  title={p.titulo}
                  onClick={() => setI(k)}
                  className="py-2 cursor-pointer"
                >
                  <span className={`block h-1 rounded-full transition-all ${k === i ? "w-8 bg-yellow" : "w-4 bg-white/30 hover:bg-white/60"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
