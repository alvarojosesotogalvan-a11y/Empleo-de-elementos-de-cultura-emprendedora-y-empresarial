import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Edit3,
  RotateCcw,
  Save,
  Search,
} from 'lucide-react';
import { PROGRAM_META, STUDY_MATERIALS } from '../data/senaCaseData';
import { PedagogicalUnit, RapId } from '../types/curriculum';

interface PedagogicalMapViewProps {
  units: PedagogicalUnit[];
  initialFilterRap: RapId | 'ALL';
  onUpdateUnit: (updated: PedagogicalUnit) => void;
  onResetUnits: () => void;
  onOpenMaterial: (materialId: string) => void;
  onJumpToCase: (rapId: RapId) => void;
}

export function PedagogicalMapView({
  units,
  initialFilterRap,
  onUpdateUnit,
  onResetUnits,
  onOpenMaterial,
  onJumpToCase,
}: PedagogicalMapViewProps) {
  const [filterRap, setFilterRap] = useState<RapId | 'ALL'>(initialFilterRap);
  const [query, setQuery] = useState('');
  const [expandedChecklist, setExpandedChecklist] = useState<Record<string, boolean>>({});
  const [editingRap, setEditingRap] = useState<RapId | null>(null);
  const [draft, setDraft] = useState<{
    tiempoHoras: number;
    guiaAprendizaje: string;
    actividadCodigo: string;
    actividadDesc: string;
    evidenciaCodigo: string;
    evidenciaNombre: string;
    instrumentoCodigo: string;
    instrumentoTipo: string;
  } | null>(null);

  const totalHours = useMemo(
    () => units.reduce((sum, u) => sum + u.tiempoHoras, 0),
    [units]
  );

  const filteredUnits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return units.filter((u) => {
      if (filterRap !== 'ALL' && u.rapId !== filterRap) return false;
      if (!q) return true;
      const blob = [
        u.codigoRap,
        u.nombreRap,
        u.guiaAprendizaje,
        u.actividadAprendizaje.codigo,
        u.actividadAprendizaje.descripcion,
        u.evidencia.codigo,
        u.evidencia.nombre,
        u.instrumentoEvaluacion.codigo,
        u.instrumentoEvaluacion.tipo,
        ...u.conocimientosSaber,
        ...u.conocimientosProceso,
        ...u.criteriosEvaluacion,
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }, [units, filterRap, query]);

  const startEdit = (u: PedagogicalUnit) => {
    setEditingRap(u.rapId);
    setDraft({
      tiempoHoras: u.tiempoHoras,
      guiaAprendizaje: u.guiaAprendizaje,
      actividadCodigo: u.actividadAprendizaje.codigo,
      actividadDesc: u.actividadAprendizaje.descripcion,
      evidenciaCodigo: u.evidencia.codigo,
      evidenciaNombre: u.evidencia.nombre,
      instrumentoCodigo: u.instrumentoEvaluacion.codigo,
      instrumentoTipo: u.instrumentoEvaluacion.tipo,
    });
  };

  const saveEdit = (u: PedagogicalUnit) => {
    if (!draft) return;
    onUpdateUnit({
      ...u,
      tiempoHoras: Math.max(1, Number(draft.tiempoHoras) || 1),
      guiaAprendizaje: draft.guiaAprendizaje.trim() || u.guiaAprendizaje,
      actividadAprendizaje: {
        codigo: draft.actividadCodigo.trim() || u.actividadAprendizaje.codigo,
        descripcion: draft.actividadDesc.trim() || u.actividadAprendizaje.descripcion,
      },
      evidencia: {
        ...u.evidencia,
        codigo: draft.evidenciaCodigo.trim() || u.evidencia.codigo,
        nombre: draft.evidenciaNombre.trim() || u.evidencia.nombre,
      },
      instrumentoEvaluacion: {
        ...u.instrumentoEvaluacion,
        codigo: draft.instrumentoCodigo.trim() || u.instrumentoEvaluacion.codigo,
        tipo: draft.instrumentoTipo.trim() || u.instrumentoEvaluacion.tipo,
      },
    });
    setEditingRap(null);
    setDraft(null);
  };

  return (
    <div className="space-y-8">
      {/* Header & Summary */}
      <div className="space-y-3">
        <div className="text-xs font-mono text-[#4C5D55] flex flex-wrap items-center gap-2">
          <span>{PROGRAM_META.programa}</span>
          <span aria-hidden="true">·</span>
          <span>Competencia {PROGRAM_META.competenciaCodigo}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Total: {totalHours} horas</span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <h1 className="font-display text-3xl font-bold text-[#14231D]">
              Mapa de Planeación Pedagógica
            </h1>
            <p className="text-sm text-[#4C5D55] leading-relaxed">
              {PROGRAM_META.competenciaNombre}. Incluye conocimientos del saber y proceso, criterios de evaluación, actividades de aprendizaje (AA), horas, evidencias, instrumentos, Guía 5 y materiales. Puedes editar cualquier bloque para ajustarlo a tu planeación oficial.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetUnits}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#4C5D55] hover:text-[#14231D] bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Restablecer planeación base</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filtrar planeación por Resultado de Aprendizaje"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FFFFFF] border border-[#DCE3DF] rounded-xl"
        >
          {(['ALL', 'RAP-01', 'RAP-02', 'RAP-03', 'RAP-04'] as const).map((id) => {
            const active = filterRap === id;
            const label = id === 'ALL' ? 'Todos los RAP' : id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilterRap(id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#14231D] text-white'
                    : 'text-[#4C5D55] hover:text-[#14231D]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-[#4C5D55] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar conocimiento, criterio o evidencia..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#FFFFFF] border border-[#DCE3DF] rounded-xl text-[#14231D] placeholder:text-[#768880] focus:outline-none focus:border-[#0F7A47]"
          />
        </div>
      </div>

      {/* Pedagogical Matrix Cards */}
      {filteredUnits.length === 0 ? (
        <div className="p-10 bg-[#FFFFFF] border border-[#DCE3DF] rounded-2xl text-center space-y-2">
          <p className="font-display text-base font-semibold text-[#14231D]">
            No se encontraron resultados para “{query}”
          </p>
          <p className="text-sm text-[#4C5D55]">
            Prueba limpiando el filtro o buscando por código de RAP, evidencia o concepto clave.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredUnits.map((unit) => {
            const isEditing = editingRap === unit.rapId;
            const isChecklistOpen = !!expandedChecklist[unit.rapId];
            const mats = STUDY_MATERIALS.filter((m) =>
              unit.materialesFormacionIds.includes(m.id)
            );

            return (
              <article
                key={unit.rapId}
                className="bg-[#FFFFFF] border border-[#DCE3DF] rounded-2xl overflow-hidden"
              >
                {/* Unit Header */}
                <div className="px-6 py-5 border-b border-[#DCE3DF] bg-[#F6F8F7]/60 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="text-xs font-mono text-[#0F7A47] font-semibold flex flex-wrap items-center gap-2">
                      <span>Resultado de Aprendizaje {unit.codigoRap}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Semana {unit.semana}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{unit.tiempoHoras} horas</span>
                      <span aria-hidden="true">·</span>
                      <span>{unit.guiaAprendizaje}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#14231D]">
                      {unit.nombreRap}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onJumpToCase(unit.rapId)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#0F7A47] bg-[#EBF5EF] hover:bg-[#D8EDE0] rounded-lg transition-colors whitespace-nowrap"
                    >
                      Ver en caso Luisito
                    </button>
                    {!isEditing ? (
                      <button
                        type="button"
                        onClick={() => startEdit(unit)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#4C5D55] hover:text-[#14231D] bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ajustar campos</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => saveEdit(unit)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F7A47] hover:bg-[#0A5A34] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Save className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Guardar cambios</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Inline Editor when active */}
                {isEditing && draft && (
                  <div className="p-6 bg-[#EBF5EF]/60 border-b border-[#C6E2D1] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#14231D]">Tiempo (horas)</span>
                      <input
                        type="number"
                        min={1}
                        max={200}
                        value={draft.tiempoHoras}
                        onChange={(e) =>
                          setDraft({ ...draft, tiempoHoras: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 text-sm font-mono bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#14231D]">Guía de Aprendizaje</span>
                      <input
                        type="text"
                        value={draft.guiaAprendizaje}
                        onChange={(e) =>
                          setDraft({ ...draft, guiaAprendizaje: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#14231D]">Código AA / ATA</span>
                      <input
                        type="text"
                        value={draft.actividadCodigo}
                        onChange={(e) =>
                          setDraft({ ...draft, actividadCodigo: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm font-mono bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#14231D]">Código de Evidencia</span>
                      <input
                        type="text"
                        value={draft.evidenciaCodigo}
                        onChange={(e) =>
                          setDraft({ ...draft, evidenciaCodigo: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm font-mono bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg"
                      />
                    </label>
                    <label className="block space-y-1 md:col-span-2">
                      <span className="text-xs font-semibold text-[#14231D]">Nombre de Evidencia</span>
                      <input
                        type="text"
                        value={draft.evidenciaNombre}
                        onChange={(e) =>
                          setDraft({ ...draft, evidenciaNombre: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#14231D]">Código Instrumento</span>
                      <input
                        type="text"
                        value={draft.instrumentoCodigo}
                        onChange={(e) =>
                          setDraft({ ...draft, instrumentoCodigo: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm font-mono bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-xs font-semibold text-[#14231D]">Tipo de Instrumento</span>
                      <input
                        type="text"
                        value={draft.instrumentoTipo}
                        onChange={(e) =>
                          setDraft({ ...draft, instrumentoTipo: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DCE3DF] rounded-lg"
                      />
                    </label>
                  </div>
                )}

                {/* Curricular Grid: Saber, Proceso, Criterios */}
                <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 border-b border-[#DCE3DF]">
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-mono font-semibold text-[#4C5D55]">
                      Conocimientos del Saber
                    </h3>
                    <ul className="space-y-2 text-sm text-[#24352E] list-disc list-inside">
                      {unit.conocimientosSaber.map((k, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {k}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-mono font-semibold text-[#4C5D55]">
                      Conocimientos de Proceso
                    </h3>
                    <ul className="space-y-2 text-sm text-[#24352E] list-disc list-inside">
                      {unit.conocimientosProceso.map((k, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {k}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-mono font-semibold text-[#0F7A47]">
                      Criterios de Evaluación
                    </h3>
                    <ul className="space-y-2 text-sm text-[#14231D] list-disc list-inside">
                      {unit.criteriosEvaluacion.map((c, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Operational Strip: AA, Evidencia, Instrumento, Materiales */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-[#4C5D55]">
                      Actividad de Aprendizaje (AA)
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#14231D]">
                      {unit.actividadAprendizaje.codigo}
                    </p>
                    <p className="text-sm text-[#24352E] leading-relaxed">
                      {unit.actividadAprendizaje.descripcion}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-[#4C5D55]">
                      Evidencia del Aprendiz
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#0F7A47]">
                      {unit.evidencia.codigo} · {unit.evidencia.tipo}
                    </p>
                    <p className="text-sm font-semibold text-[#14231D]">
                      {unit.evidencia.nombre}
                    </p>
                    <p className="text-xs text-[#4C5D55] leading-relaxed">
                      {unit.evidencia.descripcion}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-mono text-[#4C5D55]">
                      Instrumento de Evaluación
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#14231D]">
                      {unit.instrumentoEvaluacion.codigo}
                    </p>
                    <p className="text-sm text-[#24352E]">
                      {unit.instrumentoEvaluacion.tipo}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedChecklist((prev) => ({
                          ...prev,
                          [unit.rapId]: !prev[unit.rapId],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F7A47] hover:text-[#0A5A34]"
                    >
                      <CheckSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {isChecklistOpen ? 'Ocultar ítems' : 'Ver ítems de verificación'}
                      </span>
                      {isChecklistOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-mono text-[#4C5D55]">
                      Materiales de Formación
                    </p>
                    <div className="space-y-2">
                      {mats.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => onOpenMaterial(m.id)}
                          className="w-full text-left p-2.5 rounded-lg bg-[#F6F8F7] hover:bg-[#EBF5EF] border border-[#DCE3DF] transition-colors flex items-start gap-2"
                        >
                          <BookOpen
                            className="w-4 h-4 text-[#0F7A47] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <span className="block font-mono text-[11px] text-[#4C5D55]">
                              {m.codigo}
                            </span>
                            <span className="block text-xs font-semibold text-[#14231D] line-clamp-2">
                              {m.titulo}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Expandable Evaluation Checklist */}
                {isChecklistOpen && (
                  <div className="px-6 py-4 bg-[#F6F8F7] border-t border-[#DCE3DF]">
                    <p className="text-xs font-mono font-semibold text-[#14231D] mb-2">
                      Ítems del Instrumento {unit.instrumentoEvaluacion.codigo} ({unit.instrumentoEvaluacion.tipo})
                    </p>
                    <ol className="space-y-1.5 text-sm text-[#24352E] list-decimal list-inside">
                      {unit.instrumentoEvaluacion.itemsChecklist.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
