import { useState } from 'react';
import { ArrowRight, BookOpen, CheckSquare } from 'lucide-react';
import { STUDY_MATERIALS } from '../data/senaCaseData';
import { RapId } from '../types/curriculum';

interface MaterialsLibraryViewProps {
  onOpenMaterial: (materialId: string) => void;
}

export function MaterialsLibraryView({
  onOpenMaterial,
}: MaterialsLibraryViewProps) {
  const [filterRap, setFilterRap] = useState<RapId | 'ALL'>('ALL');

  const materials = STUDY_MATERIALS.filter((m) =>
    filterRap === 'ALL' ? true : m.rapIds.includes(filterRap)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-xs font-mono text-[#4C5D55]">
            Biblioteca de apoyo para el aprendiz · Guía de Aprendizaje 5
          </p>
          <h1 className="font-display text-3xl font-bold text-[#14231D]">
            Materiales de Formación del Programa
          </h1>
          <p className="text-sm text-[#4C5D55] leading-relaxed">
            Consulta los componentes formativos de la competencia 240201529 con ejemplos aplicados al caso de Luisito, glosario microfinanciero y guías paso a paso para tus evidencias.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar materiales por RAP"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FFFFFF] border border-[#DCE3DF] rounded-xl self-start"
        >
          {(['ALL', 'RAP-01', 'RAP-02', 'RAP-03', 'RAP-04'] as const).map((id) => {
            const active = filterRap === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilterRap(id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F7A47] text-white'
                    : 'text-[#4C5D55] hover:text-[#14231D]'
                }`}
              >
                {id === 'ALL' ? 'Todos' : id}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {materials.map((mat) => (
          <article
            key={mat.id}
            className="bg-[#FFFFFF] border border-[#DCE3DF] rounded-2xl p-6 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="text-xs font-mono text-[#4C5D55] flex flex-wrap items-center gap-2">
                <span className="text-[#0F7A47] font-semibold">{mat.codigo}</span>
                <span aria-hidden="true">·</span>
                <span>{mat.unidadGuia}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{mat.tiempoLecturaMin} min</span>
              </div>

              <h2 className="font-display text-xl font-bold text-[#14231D]">
                {mat.titulo}
              </h2>

              <p className="text-sm text-[#4C5D55] leading-relaxed">
                {mat.resumen}
              </p>

              <div className="pt-2 space-y-1.5">
                <p className="text-xs font-mono text-[#4C5D55]">
                  Contenido incluido ({mat.secciones.length} temas · {mat.glosario.length} términos clave):
                </p>
                <ul className="space-y-1 text-sm text-[#24352E]">
                  {mat.secciones.map((sec, idx) => (
                    <li key={idx} className="truncate">
                      {sec.titulo}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCE3DF] flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#0A5A34] font-medium">
                <CheckSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Incluye guía práctica de evidencia</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenMaterial(mat.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#14231D] hover:bg-[#0F7A47] rounded-lg transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Estudiar material</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
