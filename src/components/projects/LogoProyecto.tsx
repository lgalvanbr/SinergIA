/**
 * Logos de los proyectos del laboratorio. Un mismo sistema para todos: un
 * glifo de línea (trazo de 2,2 sobre una retícula de 48) dentro de un
 * cuadrado redondeado con el color propio del proyecto. Cada glifo resume
 * el objeto de estudio con la menor cantidad de trazos posible.
 */

const G = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const GLIFOS: Record<string, React.ReactNode> = {
  // Columnas de datos sobre un mapa: infraestructura medida y comparada.
  "infraestructura-visible": (
    <g {...G}>
      <path d="M10 36h28" />
      <path d="M14 36V26M21 36V18M28 36V22M35 36V12" />
      <circle cx="35" cy="12" r="0.6" fill="currentColor" />
    </g>
  ),
  // Casa de dos pisos sobre la onda del sismo.
  "mesa-vibratoria": (
    <g {...G}>
      <path d="M15 31V15h18v16M15 23h18" />
      <path d="M9 37c2.5-3 5-3 7.5 0s5 3 7.5 0 5-3 7.5 0 5 3 7.5 0" />
    </g>
  ),
  // Meandro del río sobre curvas de nivel.
  "geodata-rio-sinu": (
    <g {...G}>
      <path d="M12 10c10 4-6 10 4 14s-6 10 4 14" />
      <path d="M26 12c6 1 10 5 10 12s-4 11-10 12" opacity=".45" />
    </g>
  ),
  // Cubo con las esquinas de encuadre de la realidad aumentada.
  ciamar: (
    <g {...G}>
      <path d="M24 15l8 4.5v9L24 33l-8-4.5v-9zM24 24l8-4.5M24 24v9M24 24l-8-4.5" />
      <path d="M9 15V9h6M33 9h6v6M39 33v6h-6M15 39H9v-6" />
    </g>
  ),
  // Cubo isométrico atravesado por la cinta de replanteo.
  workshop: (
    <g {...G}>
      <path d="M24 10l12 7v14l-12 7-12-7V17zM12 17l12 7 12-7M24 24v14" />
      <path d="M8 30l32-12" strokeWidth={2.6} />
    </g>
  ),
  // Manzana dividida en lotes, con un lote que se levanta.
  "plan-parcial-wanchaq": (
    <g {...G}>
      <path d="M10 38h28M10 38V22h10v16M20 38V26h8v12M28 38V14h10v24" />
      <path d="M31 19h4M31 24h4M31 29h4" opacity=".5" />
    </g>
  ),
  // Casa de techo inclinado junto a la línea del metro.
  "plan-parcial-teusaquillo": (
    <g {...G}>
      <path d="M10 36V24l9-7 9 7v12zM16 36v-6h6v6" />
      <path d="M33 10v28M38 10v28M33 16h5M33 23h5M33 30h5" />
    </g>
  ),
  // Escáner al centro y el barrido de puntos que deja.
  "modelos-lidar": (
    <g {...G}>
      <circle cx="24" cy="24" r="3" />
      <path d="M24 12a12 12 0 0 1 12 12" />
      <path d="M24 6a18 18 0 0 1 18 18" opacity=".45" />
      <circle cx="12" cy="30" r="0.6" fill="currentColor" />
      <circle cx="15" cy="36" r="0.6" fill="currentColor" />
      <circle cx="9" cy="22" r="0.6" fill="currentColor" />
    </g>
  ),
  // Dos rutas que se cruzan en una estación.
  "mapa-sistema-bogota": (
    <g {...G}>
      <path d="M8 34l10-10h12l10-10" />
      <path d="M12 12l12 12v14" />
      <circle cx="24" cy="24" r="3.4" fill="currentColor" />
    </g>
  ),
  // Perfil de ciudad: edificios de distintas alturas.
  "bogota-3d": (
    <g {...G}>
      <path d="M8 38h32M11 38V24h7v14M18 38V12h8v26M26 38V20h6v18M32 38V28h6v10" />
    </g>
  ),
  // Vehículo cruzando la línea de conteo, con su estela de emisiones.
  "trafico-emisiones": (
    <g {...G}>
      <path d="M24 8v32" strokeDasharray="3 4" />
      <path d="M28 28v-5l3-5h8l2 5v5zM30 28v3M39 28v3" />
      <circle cx="14" cy="24" r="3" opacity=".7" />
      <circle cx="8" cy="20" r="2" opacity=".45" />
    </g>
  ),
  // Vía en zigzag que baja de la cordillera.
  "via-sumapaz": (
    <g {...G}>
      <path d="M6 22l10-10 8 8 6-6 12 12" opacity=".5" />
      <path d="M20 18l10 6-14 6 16 8" />
    </g>
  ),
  // Satélite sobre la red de drenaje.
  "visor-via-sumapaz": (
    <g {...G}>
      <path d="M30 8l6 6M27 11l6 6M33 5l6 6M29 15l-3 3" />
      <path d="M8 40c4-6 6-8 10-9M18 31c2-4 1-7 3-10M18 31c4 1 7 3 9 7" />
    </g>
  ),
};

export function LogoProyecto({
  id,
  color,
  size = 40,
  className = "",
}: {
  id: string;
  color: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[28%] text-white shrink-0 ${className}`}
      style={{ width: size, height: size, backgroundColor: color }}
      aria-hidden
    >
      <svg viewBox="0 0 48 48" width={size * 0.78} height={size * 0.78}>
        {GLIFOS[id]}
      </svg>
    </span>
  );
}
