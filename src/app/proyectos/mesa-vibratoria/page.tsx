import type { Metadata } from "next";
import { HistoriaCasa } from "@/components/mesa-vibratoria/HistoriaCasa";

export const metadata: Metadata = {
  title: "Mesa Vibratoria",
  description:
    "Cómo instrumentamos una casa de dos pisos, la sacudimos en la mesa vibratoria del Laboratorio CIAM y llevamos cada sensor a un visor 3D.",
};

export default function MesaVibratoriaPage() {
  return <HistoriaCasa />;
}
