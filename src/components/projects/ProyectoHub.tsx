import { ArrowUpRight } from "lucide-react";

/**
 * Ficha de los proyectos publicados en el hub del laboratorio
 * (sinergiahub.cuadreb.com). La ilustración es la escena isométrica que el
 * hub dibuja para cada herramienta, guardada como SVG en public/projects/hub.
 */
export interface DatosHub {
  url: string;
  ilustracion: string;
  descripcion: string;
  etiquetas: string[];
  nota?: string;
  cta: string;
  linea: string;
  titulo: string;
}

export function ProyectoHub({ d }: { d: DatosHub }) {
  const dominio = d.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="grid md:grid-cols-[1.1fr_1fr] gap-8 items-center">
      <div className="rounded-2xl bg-[#141719] border border-black/10 p-4 sm:p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={d.ilustracion} alt="" className="w-full h-auto" />
      </div>
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
          <span className="text-sm text-foreground-secondary">{d.linea}</span>
          <span className="text-sm font-medium text-black">En línea</span>
        </div>
        <h3 className="text-2xl font-semibold text-black mt-1 mb-4">{d.titulo}</h3>
        <p className="text-[15px] sm:text-base text-foreground-secondary leading-relaxed mb-6">{d.descripcion}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {d.etiquetas.map((e) => (
            <span key={e} className="text-xs px-2.5 py-1 rounded-full border border-border-strong text-foreground-secondary">
              {e}
            </span>
          ))}
        </div>
        {d.nota && <p className="text-[13px] text-foreground-secondary/80 mb-6">{d.nota}</p>}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-black/10">
          <a
            href={d.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white text-[14px] font-medium hover:bg-black/80 transition-colors"
          >
            {d.cta} <ArrowUpRight className="w-4 h-4" />
          </a>
          <span className="font-mono text-[12px] text-foreground-secondary">{dominio}</span>
        </div>
      </div>
    </div>
  );
}
