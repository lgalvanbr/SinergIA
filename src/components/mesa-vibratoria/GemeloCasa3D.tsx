"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Activity, Eye, EyeOff, Layers, Pause, RotateCcw, RotateCw, ScanLine } from "lucide-react";

/**
 * Gemelo digital de la casa de la mesa vibratoria, nativo en React Three
 * Fiber, a partir del modelo del visor original (casavibratoria.glb, repo
 * Andes-mesa-vib). El modelo ya trae su organización por grupos: G-Muros,
 * G-Losas, G-Perfiles, G-Bloquelones, G-Accs (acelerómetros), C-XLvdt
 * (paneles con LVDT), C-escalera, C-mesa y C-cimentacion. Los objetos sueltos
 * en la raíz que no empiezan por "C-" o "G-" son piezas de biblioteca y se
 * ocultan.
 */

export const MODELO_URL = "/models/casa-vibratoria.336ce0f8.glb";

const BASE_Y = 1.28;
const ALTO = 4.74;

export type TipoSensor = "acelerometro" | "lvdt-vertical" | "lvdt-diagonal";

export const TIPOS: { id: TipoSensor; label: string; prefijo: string }[] = [
  { id: "acelerometro", label: "Acelerómetros", prefijo: "A" },
  { id: "lvdt-vertical", label: "LVDT verticales", prefijo: "LV" },
  { id: "lvdt-diagonal", label: "LVDT diagonales", prefijo: "LD" },
];

export const DESCRIPCION: Record<TipoSensor, string> = {
  acelerometro:
    "Registra la aceleración del punto donde está instalado. Permite comparar la respuesta entre niveles y estimar la amplificación en altura.",
  "lvdt-vertical":
    "Mide el desplazamiento relativo vertical entre dos puntos del muro. Permite identificar levantamiento y deformaciones por flexión del panel.",
  "lvdt-diagonal":
    "Mide el desplazamiento relativo en la diagonal del panel. Junto con su par en X, permite estimar la distorsión por cortante del muro.",
};

export const CAPAS = [
  { id: "muros", label: "Muros", nodos: ["G-Muros"] },
  { id: "losas", label: "Losas", nodos: ["G-Losas"] },
  { id: "entrepiso", label: "Entrepiso Placa Fácil", nodos: ["G-Perfiles", "G-Bloquelones"] },
  { id: "escalera", label: "Escalera", nodos: ["C-escalera"] },
  { id: "cimentacion", label: "Cimentación", nodos: ["C-cimentacion"] },
  { id: "mesa", label: "Mesa vibratoria", nodos: ["C-mesa"] },
] as const;
export type CapaId = (typeof CAPAS)[number]["id"];

export interface Sensor {
  id: string;
  etiqueta: string;
  tipo: TipoSensor;
  objeto: THREE.Object3D;
  centro: THREE.Vector3;
  nivel: string;
  cara: string;
}

function nivelDe(y: number) {
  if (y < 2.0) return "Base";
  if (y < 3.7) return "Piso 1";
  if (y < 5.9) return "Piso 2";
  return "Cubierta";
}

function caraDe(c: THREE.Vector3) {
  if (c.x < 0.15) return "Fachada oeste";
  if (c.x > 4.65) return "Fachada este";
  return c.z > -2.9 ? "Muro frontal" : "Muro posterior";
}

/* ------------------------------------------------------------------ */
/* Señal de la simulación (ilustrativa)                                */
/* ------------------------------------------------------------------ */

const envolvente = (t: number) => Math.min(1, (t / 3) ** 2 * Math.exp(2 - t / 1.5));
const suelo = (t: number) =>
  (envolvente(t) * (Math.sin(2 * Math.PI * 1.3 * t) + 0.6 * Math.sin(2 * Math.PI * 2.7 * t + 1))) / 1.6;
const respuesta = (t: number) => envolvente(Math.max(0, t - 0.3)) * Math.sin(2 * Math.PI * 2.2 * t - 0.6);
const DURACION_SISMO = 14;

/* ------------------------------------------------------------------ */
/* Escena                                                              */
/* ------------------------------------------------------------------ */

export interface EstadoEscena {
  capas: Record<CapaId, boolean>;
  tipos: Record<TipoSensor, boolean>;
  rayosX: boolean;
  sismo: boolean;
  seleccion: string | null;
  /** Hace latir en amarillo todos los sensores visibles (recorrido guiado). */
  pulso?: boolean;
}

export function Modelo({
  estado,
  onSensores,
  onSeleccion,
  onFinSismo,
  onTiempo,
}: {
  estado: EstadoEscena;
  onSensores?: (s: Sensor[]) => void;
  onSeleccion?: (id: string | null) => void;
  onFinSismo?: () => void;
  onTiempo?: (t: number) => void;
}) {
  const { scene } = useGLTF(MODELO_URL);
  const raiz = useMemo(() => scene.clone(true), [scene]);

  // Indexa capas, sensores y piezas que se mueven con el sismo.
  const indice = useMemo(() => {
    raiz.updateMatrixWorld(true);
    const porNombre = new Map<string, THREE.Object3D>();
    raiz.children.forEach((c) => {
      if (!/^(C-|G-)/.test(c.name)) c.visible = false;
      porNombre.set(c.name, c);
    });

    const sensores: Sensor[] = [];
    const caja = new THREE.Box3();
    const agregar = (obj: THREE.Object3D, tipo: TipoSensor) => {
      caja.setFromObject(obj);
      const centro = caja.getCenter(new THREE.Vector3());
      sensores.push({ id: obj.uuid, etiqueta: "", tipo, objeto: obj, centro, nivel: nivelDe(centro.y), cara: caraDe(centro) });
    };
    porNombre.get("G-Accs")?.children.forEach((o) => agregar(o, "acelerometro"));
    raiz.children
      .filter((c) => c.name.startsWith("C-XLvdt"))
      .forEach((panel) =>
        panel.children.forEach((o) => agregar(o, /diag/i.test(o.name) ? "lvdt-diagonal" : "lvdt-vertical"))
      );
    // Etiquetas estables: por tipo, de abajo hacia arriba.
    TIPOS.forEach((t) => {
      sensores
        .filter((s) => s.tipo === t.id)
        .sort((a, b) => a.centro.y - b.centro.y || a.centro.x - b.centro.x)
        .forEach((s, i) => (s.etiqueta = `${t.prefijo}-${String(i + 1).padStart(2, "0")}`));
    });

    // Materiales propios para resaltar y para el modo de rayos X.
    const materialesSensor = new Map<string, THREE.MeshStandardMaterial[]>();
    sensores.forEach((s) => {
      const mats: THREE.MeshStandardMaterial[] = [];
      s.objeto.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          const m = (o.material as THREE.MeshStandardMaterial).clone();
          o.material = m;
          mats.push(m);
        }
      });
      materialesSensor.set(s.id, mats);
    });
    const materialesEstructura: THREE.MeshStandardMaterial[] = [];
    ["G-Muros", "G-Losas", "G-Perfiles", "G-Bloquelones", "C-escalera"].forEach((n) =>
      porNombre.get(n)?.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          const m = (o.material as THREE.MeshStandardMaterial).clone();
          o.material = m;
          materialesEstructura.push(m);
        }
      })
    );

    // Piezas que se desplazan en la simulación. Para cada una se guarda su
    // posición local y el vector local equivalente a 1 m en +x del mundo
    // (los grupos traen rotaciones y escalas propias). `f` es la fracción de
    // altura: 0 en la base (solo se mueve con la mesa), 1 en la cubierta.
    const moviles: { obj: THREE.Object3D; p0: THREE.Vector3; dx: THREE.Vector3; f: number }[] = [];
    const registrar = (o: THREE.Object3D, f: number) => {
      const padre = o.parent;
      if (!padre) return;
      const w = o.getWorldPosition(new THREE.Vector3());
      const a = padre.worldToLocal(w.clone());
      const b = padre.worldToLocal(w.clone().add(new THREE.Vector3(1, 0, 0)));
      moviles.push({ obj: o, p0: o.position.clone(), dx: b.sub(a), f });
    };
    raiz.children
      .filter((c) => c.visible)
      .forEach((c) => {
        if (c.name === "C-mesa" || c.name === "C-cimentacion") return registrar(c, 0);
        c.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            caja.setFromObject(o);
            const y = caja.getCenter(new THREE.Vector3()).y;
            registrar(o, THREE.MathUtils.clamp((y - BASE_Y) / ALTO, 0, 1));
          }
        });
      });

    return { porNombre, sensores, materialesSensor, materialesEstructura, moviles };
  }, [raiz]);

  // Avisa una sola vez por modelo indexado: el callback puede cambiar de
  // identidad en cada render del padre sin volver a dispararse.
  const avisado = useRef<typeof indice | null>(null);
  useEffect(() => {
    if (avisado.current === indice) return;
    avisado.current = indice;
    onSensores?.(indice.sensores);
  }, [indice, onSensores]);

  // Capas y filtros.
  useEffect(() => {
    CAPAS.forEach((c) =>
      c.nodos.forEach((n) => {
        const o = indice.porNombre.get(n);
        if (o) o.visible = estado.capas[c.id];
      })
    );
    indice.sensores.forEach((s) => (s.objeto.visible = estado.tipos[s.tipo]));
  }, [estado.capas, estado.tipos, indice]);

  // Rayos X: estructura semitransparente para ver la instrumentación.
  useEffect(() => {
    indice.materialesEstructura.forEach((m) => {
      m.transparent = estado.rayosX;
      m.opacity = estado.rayosX ? 0.18 : 1;
      m.depthWrite = !estado.rayosX;
      m.needsUpdate = true;
    });
  }, [estado.rayosX, indice]);

  // Resaltado del sensor seleccionado.
  useEffect(() => {
    indice.materialesSensor.forEach((mats, id) =>
      mats.forEach((m) => {
        const activo = id === estado.seleccion;
        m.emissive = new THREE.Color(activo ? "#ffde00" : "#000000");
        m.emissiveIntensity = activo ? 0.9 : 0;
      })
    );
  }, [estado.seleccion, estado.pulso, indice]);

  // Simulación del sismo: cada pieza se desplaza según su altura.
  const t0 = useRef<number | null>(null);
  useFrame(({ clock }) => {
    if (estado.pulso) {
      const k = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(clock.elapsedTime * 4));
      indice.materialesSensor.forEach((mats) =>
        mats.forEach((m) => {
          m.emissive.set("#ffde00");
          m.emissiveIntensity = k;
        })
      );
    }
    if (!estado.sismo) {
      if (t0.current !== null) {
        t0.current = null;
        indice.moviles.forEach((m) => m.obj.position.copy(m.p0));
        onTiempo?.(0);
      }
      return;
    }
    if (t0.current === null) t0.current = clock.elapsedTime;
    const t = clock.elapsedTime - t0.current;
    if (t > DURACION_SISMO) {
      onFinSismo?.();
      return;
    }
    const g = suelo(t) * 0.05;
    const r = respuesta(t) * 0.09;
    indice.moviles.forEach((m) => m.obj.position.copy(m.p0).addScaledVector(m.dx, g + r * m.f));
    onTiempo?.(t);
  });

  const alClic = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    let o: THREE.Object3D | null = e.object;
    while (o) {
      const s = indice.sensores.find((x) => x.objeto === o);
      if (s) return onSeleccion?.(s.id);
      o = o.parent;
    }
  };

  return <primitive object={raiz} onClick={alClic} onPointerMissed={() => onSeleccion?.(null)} />;
}

export const OBJETIVO_INICIAL = new THREE.Vector3(2.4, 3.2, -2.9);
export const CAMARA_INICIAL = new THREE.Vector3(10.5, 6.5, 6.5);

function Camara({ foco, reinicio, giro }: { foco: THREE.Vector3 | null; reinicio: number; giro: boolean }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const destino = useRef<{ target: THREE.Vector3; pos: THREE.Vector3 } | null>(null);

  useEffect(() => {
    if (!foco) return;
    const dir = camera.position.clone().sub(controls.current?.target ?? OBJETIVO_INICIAL).normalize();
    destino.current = { target: foco.clone(), pos: foco.clone().add(dir.multiplyScalar(3.2)) };
  }, [foco, camera]);

  useEffect(() => {
    destino.current = { target: OBJETIVO_INICIAL.clone(), pos: CAMARA_INICIAL.clone() };
  }, [reinicio]);

  useFrame(() => {
    const c = controls.current;
    if (!c || !destino.current) return;
    c.target.lerp(destino.current.target, 0.08);
    camera.position.lerp(destino.current.pos, 0.08);
    if (camera.position.distanceTo(destino.current.pos) < 0.01) destino.current = null;
    c.update();
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={OBJETIVO_INICIAL}
      autoRotate={giro}
      autoRotateSpeed={0.6}
      enableDamping
      minDistance={1.5}
      maxDistance={28}
      maxPolarAngle={Math.PI * 0.52}
      onStart={() => (destino.current = null)}
    />
  );
}

export function Cargando() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-white/70 text-sm whitespace-nowrap">Cargando modelo… {Math.round(progress)} %</div>
    </Html>
  );
}

/* ------------------------------------------------------------------ */
/* Visor con controles                                                 */
/* ------------------------------------------------------------------ */

function Boton({
  activo,
  onClick,
  children,
  titulo,
}: {
  activo?: boolean;
  onClick: () => void;
  children: React.ReactNode;
  titulo: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={titulo}
      aria-pressed={activo}
      className={`h-9 px-3 rounded-full text-[13px] font-medium inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
        activo ? "bg-yellow text-black border-yellow" : "bg-black/60 text-white border-white/20 hover:border-white backdrop-blur"
      }`}
    >
      {children}
    </button>
  );
}

export function GemeloCasa3D() {
  const reduce = !!useReducedMotion();
  const [sensores, setSensores] = useState<Sensor[]>([]);
  const [estado, setEstado] = useState<EstadoEscena>({
    capas: { muros: true, losas: true, entrepiso: true, escalera: true, cimentacion: true, mesa: true },
    tipos: { acelerometro: true, "lvdt-vertical": true, "lvdt-diagonal": true },
    rayosX: false,
    sismo: false,
    seleccion: null,
  });
  const [verCapas, setVerCapas] = useState(false);
  const [giro, setGiro] = useState(false);
  const [reinicio, setReinicio] = useState(0);
  const [tiempo, setTiempo] = useState(0);
  const set = <K extends keyof EstadoEscena>(k: K, v: EstadoEscena[K]) => setEstado((e) => ({ ...e, [k]: v }));

  const seleccionado = sensores.find((s) => s.id === estado.seleccion) ?? null;
  const seleccionar = (id: string | null) => set("seleccion", id);
  const foco = useMemo(() => seleccionado?.centro ?? null, [seleccionado]);

  return (
    <div className="grid lg:grid-cols-[17rem_1fr] rounded-2xl overflow-hidden border border-white/10 bg-[#111214]">
      {/* Panel de sensores */}
      <aside className="order-2 lg:order-1 border-t lg:border-t-0 lg:border-r border-white/10 flex flex-col max-h-[420px] lg:max-h-none lg:h-[640px]">
        <div className="p-4 border-b border-white/10">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-white/45 mb-3">Instrumentación</div>
          <div className="space-y-1.5">
            {TIPOS.map((t) => {
              const n = sensores.filter((s) => s.tipo === t.id).length;
              const on = estado.tipos[t.id];
              return (
                <label key={t.id} className="flex items-center gap-2.5 text-[13px] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => set("tipos", { ...estado.tipos, [t.id]: !on })}
                    className="accent-[#ffde00] w-3.5 h-3.5"
                  />
                  <span className={on ? "text-white" : "text-white/40"}>{t.label}</span>
                  <span className="ml-auto tabular-nums text-white/45">{n}</span>
                </label>
              );
            })}
          </div>
        </div>
        <ul className="flex-1 overflow-y-auto p-2" aria-label="Lista de sensores">
          {TIPOS.filter((t) => estado.tipos[t.id]).flatMap((t) =>
            sensores
              .filter((s) => s.tipo === t.id)
              .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta))
              .map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => seleccionar(s.id === estado.seleccion ? null : s.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[13px] flex items-center gap-3 cursor-pointer transition-colors ${
                      s.id === estado.seleccion ? "bg-yellow text-black" : "text-white/75 hover:bg-white/5"
                    }`}
                  >
                    <span className="font-mono text-[12px] w-11 shrink-0">{s.etiqueta}</span>
                    <span className="truncate">
                      {s.nivel} · {s.cara}
                    </span>
                  </button>
                </li>
              ))
          )}
        </ul>
      </aside>

      {/* Escena */}
      <div className="order-1 lg:order-2 relative h-[460px] sm:h-[560px] lg:h-[640px] bg-gradient-to-b from-[#1a1c20] to-[#0a0b0d]">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: CAMARA_INICIAL.toArray(), fov: 38, near: 0.1, far: 200 }}
          fallback={
            <div className="h-full flex items-center justify-center p-8 text-center text-sm text-white/60">
              Este navegador no tiene WebGL disponible, necesario para el visor 3D.
            </div>
          }
        >
          <hemisphereLight args={["#ffffff", "#3a3a3a", 0.9]} />
          <directionalLight position={[8, 14, 6]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
          <directionalLight position={[-6, 6, -8]} intensity={0.4} />
          <Suspense fallback={<Cargando />}>
            <Modelo
              estado={estado}
              onSensores={setSensores}
              onSeleccion={seleccionar}
              onFinSismo={() => set("sismo", false)}
              onTiempo={setTiempo}
            />
            <ContactShadows position={[2.4, 0, -2.9]} scale={16} blur={2.4} opacity={0.5} far={8} />
          </Suspense>
          <Camara foco={foco} reinicio={reinicio} giro={giro && !reduce} />
        </Canvas>

        {/* Barra de herramientas */}
        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
          <Boton titulo="Capas del modelo" activo={verCapas} onClick={() => setVerCapas((v) => !v)}>
            <Layers className="w-4 h-4" /> Capas
          </Boton>
          <Boton titulo="Estructura semitransparente" activo={estado.rayosX} onClick={() => set("rayosX", !estado.rayosX)}>
            <ScanLine className="w-4 h-4" /> Rayos X
          </Boton>
          <Boton titulo="Simulación visual del sismo" activo={estado.sismo} onClick={() => set("sismo", !estado.sismo)}>
            {estado.sismo ? <Pause className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
            {estado.sismo ? `Detener · ${tiempo.toFixed(1)} s` : "Simular sismo"}
          </Boton>
          <div className="ml-auto flex gap-2">
            <Boton titulo="Giro automático" activo={giro} onClick={() => setGiro((g) => !g)}>
              <RotateCw className="w-4 h-4" />
            </Boton>
            <Boton
              titulo="Restablecer vista"
              onClick={() => {
                seleccionar(null);
                setReinicio((n) => n + 1);
              }}
            >
              <RotateCcw className="w-4 h-4" />
            </Boton>
          </div>
        </div>

        {verCapas && (
          <div className="absolute top-14 left-3 w-56 p-3 rounded-xl bg-black/75 backdrop-blur border border-white/15 space-y-1">
            {CAPAS.map((c) => {
              const on = estado.capas[c.id];
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => set("capas", { ...estado.capas, [c.id]: !on })}
                  className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-[13px] text-left hover:bg-white/5 cursor-pointer"
                >
                  {on ? <Eye className="w-4 h-4 text-yellow" /> : <EyeOff className="w-4 h-4 text-white/35" />}
                  <span className={on ? "text-white" : "text-white/40"}>{c.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Ficha del sensor */}
        {seleccionado && (
          <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:w-80 p-4 rounded-xl bg-black/80 backdrop-blur border border-white/15">
            <div className="flex items-baseline justify-between mb-1">
              <span className="font-mono text-yellow text-sm">{seleccionado.etiqueta}</span>
              <span className="text-[11px] text-white/45">{TIPOS.find((t) => t.id === seleccionado.tipo)?.label}</span>
            </div>
            <div className="text-[15px] font-semibold text-white mb-2">
              {seleccionado.nivel} · {seleccionado.cara}
            </div>
            <p className="text-[12.5px] text-white/65 leading-relaxed mb-2">{DESCRIPCION[seleccionado.tipo]}</p>
            <div className="text-[11px] text-white/40 font-mono">
              x {seleccionado.centro.x.toFixed(2)} · y {seleccionado.centro.y.toFixed(2)} · z {seleccionado.centro.z.toFixed(2)} m
            </div>
          </div>
        )}

        {estado.sismo && (
          <div className="absolute bottom-3 left-3 text-[11px] text-white/45 max-w-xs">
            Simulación visual con señal ilustrativa y deformación amplificada.
          </div>
        )}
      </div>
    </div>
  );
}
