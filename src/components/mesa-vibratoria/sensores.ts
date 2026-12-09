/**
 * Instrumentos de la casa ensayada en la mesa vibratoria del CIAM, extraídos
 * del modelo 3D del visor (casavibratoria.glb, repo Andes-mesa-vib): centro
 * de cada objeto instrumentado (prefijo "C-") en coordenadas del modelo
 * (x = largo de la fachada, y = altura; unidades del modelo, al parecer metros).
 * Se cuentan 17 acelerómetros (G-Accs) y 16 LVDT (4 paneles C-XLvdt con 2
 * verticales y 2 diagonales cada uno), ubicados por el centro de su tubo.
 */
export type TipoSensor = "acelerometro" | "lvdt-vertical" | "lvdt-diagonal";
export type CaraSensor = "frontal" | "posterior" | "lateral-oeste" | "lateral-este";

export interface Sensor {
  id: string;
  tipo: TipoSensor;
  cara: CaraSensor;
  x: number;
  y: number;
}

/** Extensión del modelo: fachada de 0 a 4.81; la casa arranca sobre la
 * plataforma en y = 1.28 y la cubierta llega a 6.02. Losas aproximadas. */
export const CASA = { ancho: 4.81, base: 1.28, losa1: 3.62, cubierta: 6.02 } as const;

export const sensores: Sensor[] = [
  { id: "C-Acelerometro.009", tipo: "acelerometro", cara: "lateral-oeste", x: -0.08, y: 1.37 },
  { id: "C-Acelerometro.005", tipo: "acelerometro", cara: "frontal", x: 2.37, y: 1.47 },
  { id: "C-Acelerometro.007", tipo: "acelerometro", cara: "posterior", x: 2.37, y: 1.47 },
  { id: "C-Acelerometro.013", tipo: "acelerometro", cara: "lateral-oeste", x: -0.03, y: 2.50 },
  { id: "C-Acelerometro.008", tipo: "acelerometro", cara: "lateral-este", x: 4.81, y: 2.50 },
  { id: "C-Acelerometro.016", tipo: "acelerometro", cara: "lateral-este", x: 4.81, y: 3.52 },
  { id: "C-Acelerometro.012", tipo: "acelerometro", cara: "lateral-oeste", x: -0.03, y: 3.52 },
  { id: "C-Acelerometro.002", tipo: "acelerometro", cara: "posterior", x: 2.37, y: 3.74 },
  { id: "C-Acelerometro.003", tipo: "acelerometro", cara: "frontal", x: 2.37, y: 3.74 },
  { id: "C-Acelerometro.015", tipo: "acelerometro", cara: "lateral-oeste", x: -0.03, y: 4.78 },
  { id: "C-Acelerometro.011", tipo: "acelerometro", cara: "lateral-este", x: 4.81, y: 4.78 },
  { id: "C-Acelerometro.014", tipo: "acelerometro", cara: "lateral-este", x: 4.81, y: 4.78 },
  { id: "C-Acelerometro.010", tipo: "acelerometro", cara: "lateral-oeste", x: -0.03, y: 5.80 },
  { id: "C-Acelerometro.004", tipo: "acelerometro", cara: "lateral-este", x: 4.81, y: 5.80 },
  { id: "C-Acelerometro.006", tipo: "acelerometro", cara: "lateral-este", x: 4.81, y: 5.80 },
  { id: "C-Acelerometro", tipo: "acelerometro", cara: "frontal", x: 2.37, y: 6.02 },
  { id: "C-Acelerometro.001", tipo: "acelerometro", cara: "posterior", x: 2.37, y: 6.02 },
  { id: "C-tuboDiag.003", tipo: "lvdt-diagonal", cara: "posterior", x: 1.41, y: 2.28 },
  { id: "C-tuboDiag.002", tipo: "lvdt-diagonal", cara: "posterior", x: 1.58, y: 2.28 },
  { id: "C-tuboDiag.001", tipo: "lvdt-diagonal", cara: "frontal", x: 3.01, y: 2.28 },
  { id: "C-tuboDiag", tipo: "lvdt-diagonal", cara: "frontal", x: 3.18, y: 2.28 },
  { id: "C-tuboDiag.007", tipo: "lvdt-diagonal", cara: "posterior", x: 1.41, y: 4.69 },
  { id: "C-tuboDiag.006", tipo: "lvdt-diagonal", cara: "posterior", x: 1.58, y: 4.69 },
  { id: "C-tuboDiag.005", tipo: "lvdt-diagonal", cara: "frontal", x: 3.01, y: 4.69 },
  { id: "C-tuboDiag.004", tipo: "lvdt-diagonal", cara: "frontal", x: 3.18, y: 4.69 },
  { id: "C-tuboVert.003", tipo: "lvdt-vertical", cara: "posterior", x: 0.34, y: 2.24 },
  { id: "C-tuboVert.001", tipo: "lvdt-vertical", cara: "frontal", x: 1.95, y: 2.24 },
  { id: "C-tuboVert.002", tipo: "lvdt-vertical", cara: "posterior", x: 2.65, y: 2.24 },
  { id: "C-tuboVert", tipo: "lvdt-vertical", cara: "frontal", x: 4.25, y: 2.24 },
  { id: "C-tuboVert.007", tipo: "lvdt-vertical", cara: "posterior", x: 0.34, y: 4.65 },
  { id: "C-tuboVert.005", tipo: "lvdt-vertical", cara: "frontal", x: 1.95, y: 4.65 },
  { id: "C-tuboVert.006", tipo: "lvdt-vertical", cara: "posterior", x: 2.65, y: 4.65 },
  { id: "C-tuboVert.004", tipo: "lvdt-vertical", cara: "frontal", x: 4.25, y: 4.65 },
];
