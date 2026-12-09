"use client";

import { motion, type MotionValue } from "motion/react";
import { CASA, sensores, type Sensor, type TipoSensor } from "./sensores";

/**
 * Corte esquemático de la casa por el muro instrumentado, dibujado en las
 * coordenadas reales del modelo 3D del visor (100 px por unidad del modelo).
 * Solo se pintan los instrumentos de la cara frontal y las dos laterales: la
 * cara posterior repite la misma disposición y se superpondría.
 */
export const VIEW_W = 690;
export const VIEW_H = 640;
const SX = 100;
export const X = (x: number) => 60 + x * SX;
export const Y = (y: number) => 560 - (y - CASA.base) * SX;

export const sensoresVisibles: Sensor[] = sensores.filter((s) => s.cara !== "posterior");

export const conteo: Record<TipoSensor, number> = sensores.reduce(
  (acc, s) => ({ ...acc, [s.tipo]: (acc[s.tipo] ?? 0) + 1 }),
  {} as Record<TipoSensor, number>
);

const diagonalesQueSuben = new Set(
  sensores
    .filter((s) => s.tipo === "lvdt-diagonal")
    .filter((s, _, all) =>
      all.some((o) => o.id !== s.id && Math.abs(o.y - s.y) < 0.05 && Math.abs(o.x - s.x) < 0.5 && s.x > o.x)
    )
    .map((s) => s.id)
);

/** Largo aproximado de los tubos de medición sobre el muro (unidades del modelo). */
const TUBO_V = 1.9;

export function Plataforma({ shift }: { shift?: MotionValue<number> }) {
  return (
    <motion.g style={shift ? { x: shift } : undefined}>
      <rect x={30} y={Y(CASA.base)} width={540} height={18} rx={3} className="fill-white/15" />
      <rect x={30} y={Y(CASA.base)} width={540} height={3} className="fill-yellow" />
      {[70, 210, 390, 530].map((x) => (
        <rect key={x} x={x - 6} y={Y(CASA.base) + 18} width={12} height={40} className="fill-white/10" />
      ))}
    </motion.g>
  );
}

/** Patrón de bloque para los muros. */
export function PatronBloque({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse">
        <path d="M0 0H40M0 10H40M0 20H40M20 0V10M0 10V20M40 10V20" className="stroke-white/[0.07]" strokeWidth="1" fill="none" />
      </pattern>
    </defs>
  );
}

export function SensorMark({ s, active = true }: { s: Sensor; active?: boolean }) {
  const cx = X(s.x);
  const cy = Y(s.y);
  if (s.tipo === "acelerometro") {
    return (
      <g>
        {active && <circle cx={cx} cy={cy} r={11} className="fill-yellow/20" />}
        <rect x={cx - 5} y={cy - 5} width={10} height={10} rx={2} className="fill-yellow" />
      </g>
    );
  }
  if (s.tipo === "lvdt-vertical") {
    const half = (TUBO_V / 2) * SX;
    return <line x1={cx} y1={cy - half} x2={cx} y2={cy + half} className="stroke-white" strokeWidth={3} strokeLinecap="round" />;
  }
  if (s.tipo === "lvdt-diagonal") {
    // Los dos tubos diagonales de cada panel están casi en el mismo centro y
    // forman una X: el de x mayor sube hacia la derecha y el otro baja.
    const sube = diagonalesQueSuben.has(s.id);
    const dx = 1.05 * SX;
    const dy = 0.85 * SX;
    return (
      <line
        x1={cx - dx}
        y1={sube ? cy + dy : cy - dy}
        x2={cx + dx}
        y2={sube ? cy - dy : cy + dy}
        className="stroke-white/80"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="10 5"
      />
    );
  }
  return <rect x={cx - 7} y={cy - 4} width={14} height={8} rx={1.5} className="fill-white" />;
}
