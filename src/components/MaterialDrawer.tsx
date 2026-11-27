import { useEffect } from 'react';
import { BookOpen, CheckSquare, X, ArrowUpRight } from 'lucide-react';
import { StudyMaterial } from '../types/curriculum';

interface MaterialDrawerProps {
  material: StudyMaterial | null;
  onClose: () => void;
  onOpenFullLibrary: () => void;
}

export function MaterialDrawer({
  material,
  onClose,
  onOpenFullLibrary,
}: MaterialDrawerProps) {
  useEffect(() => {
    if (!material) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [material, onClose]);

  if (!material) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#14231D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="material-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FFFFFF] h-full overflow-y-auto border-l border-[#DCE3DF] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#FFFFFF] border-b border-[#DCE3DF] px-6 py-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-mono text-[#4C5D55] flex flex-wrap items-center gap-2">
              <span>{material.codigo}</span>
              <span aria-hidden="true">·</span>
              <span>{material.unidadGuia}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{material.tiempoLecturaMin} min de lectura</span>
            </div>
            <h2
              id="material-drawer-title"
              className="mt-1.5 font-display text-xl font-bold text-[#14231D]"
            >
              {material.titulo}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar material de formación"
            className="p-2 rounded-lg text-[#4C5D55] hover:text-[#14231D] hover:bg-[#F6F8F7] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-8 flex-1">
          <p className="text-sm leading-relaxed text-[#4C5D55]">
            {material.resumen}
          </p>

          <div className="space-y-6">
            {material.secciones.map((sec, idx) => (
              <section
                key={idx}
                className="pt-5 border-t border-[#DCE3DF] first:border-t-0 first:pt-0"
              >
                <h3 className="font-display text-base font-semibold text-[#14231D]">
                  {sec.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2C3E36]">
                  {sec.contenido}
                </p>
                <div className="mt-3 p-4 rounded-xl bg-[#F6F8F7] border border-[#DCE3DF]">
                  <p className="text-xs font-semibold text-[#0F7A47]">
                    Aplicación en el caso de Luisito
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#14231D]">
                    {sec.ejemploLuisito}
                  </p>
                </div>
              </section>
            ))}
          </div>

          <section className="pt-6 border-t border-[#DCE3DF]">
            <div className="flex items-center gap-2 text-[#14231D]">
              <BookOpen className="w-4 h-4 text-[#0F7A47]" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold">
                Glosario esencial de microfinanzas y emprendimiento
              </h3>
            </div>
            <dl className="mt-4 divide-y divide-[#DCE3DF] border border-[#DCE3DF] rounded-xl bg-[#FFFFFF]">
              {material.glosario.map((item, idx) => (
                <div key={idx} className="p-4">
                  <dt className="text-sm font-semibold text-[#14231D]">
                    {item.termino}
                  </dt>
                  <dd className="mt-1 text-sm text-[#4C5D55] leading-relaxed">
                    {item.definicion}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="p-5 rounded-xl bg-[#EBF5EF] border border-[#C6E2D1]">
            <div className="flex items-center gap-2 text-[#0A5A34]">
              <CheckSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold">
                {material.plantillaPractica.titulo}
              </h3>
            </div>
            <ol className="mt-3 space-y-2.5 text-sm text-[#14231D] list-decimal list-inside">
              {material.plantillaPractica.pasos.map((paso, idx) => (
                <li key={idx} className="leading-relaxed">
                  {paso}
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="sticky bottom-0 bg-[#FFFFFF] border-t border-[#DCE3DF] px-6 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullLibrary();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F7A47] hover:text-[#0A5A34] transition-colors whitespace-nowrap"
          >
            <span>Ver biblioteca completa de materiales</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-[#14231D] bg-[#F6F8F7] hover:bg-[#E7ECEA] border border-[#DCE3DF] rounded-lg transition-colors whitespace-nowrap"
          >
            Volver al estudio
          </button>
        </div>
      </div>
    </div>
  );
}
