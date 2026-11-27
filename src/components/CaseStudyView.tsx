import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Presentation,
  User,
  Users,
} from 'lucide-react';
import {
  LUISITO_CHAPTERS,
  PROGRAM_META,
  STUDY_MATERIALS,
} from '../data/senaCaseData';
import { LifeDimension, PedagogicalUnit, RapId } from '../types/curriculum';
import { RapInteractiveLab } from './RapInteractiveLab';

interface CaseStudyViewProps {
  selectedRap: RapId;
  onSelectRap: (rapId: RapId) => void;
  pedagogicalUnits: PedagogicalUnit[];
  onOpenMaterial: (materialId: string) => void;
  onJumpToSession: (rapId: RapId) => void;
  onJumpToPlanning: (rapId: RapId) => void;
}

const DIMENSIONS: {
  id: LifeDimension;
  label: string;
  icon: typeof User;
}[] = [
  { id: 'personal', label: 'Vida Personal', icon: User },
  { id: 'profesional', label: 'Vida Profesional', icon: Briefcase },
  { id: 'social', label: 'Vida Social', icon: Users },
];

export function CaseStudyView({
  selectedRap,
  onSelectRap,
  pedagogicalUnits,
  onOpenMaterial,
  onJumpToSession,
  onJumpToPlanning,
}: CaseStudyViewProps) {
  const [activeDimension, setActiveDimension] = useState<LifeDimension>('profesional');
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const chapter =
    LUISITO_CHAPTERS.find((c) => c.rapId === selectedRap) ?? LUISITO_CHAPTERS[0];
  const unit =
    pedagogicalUnits.find((u) => u.rapId === selectedRap) ?? pedagogicalUnits[0];
  const dimApp = chapter.aplicacionesVidaReal[activeDimension];
  const chapterMaterials = STUDY_MATERIALS.filter((m) =>
    chapter.materialesClaveIds.includes(m.id)
  );

  const currentIdx = LUISITO_CHAPTERS.findIndex((c) => c.rapId === selectedRap);
  const nextChapter =
    currentIdx >= 0 && currentIdx < LUISITO_CHAPTERS.length - 1
      ? LUISITO_CHAPTERS[currentIdx + 1]
      : null;

  return (
    <div className="space-y-10">
      {/* Program Context Intro + 4-RAP Chapter Rail */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-4xl">
          <div className="text-xs font-mono text-[#4C5D55] flex flex-wrap items-center gap-2">
            <span>{PROGRAM_META.programa}</span>
            <span aria-hidden="true">·</span>
            <span>Competencia {PROGRAM_META.competenciaCodigo}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{PROGRAM_META.duracionTotalHoras} horas</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14231D]">
            Estudio de Caso: La Ruta Emprendedora de Luisito
          </h1>
          <p className="text-base text-[#4C5D55] leading-relaxed max-w-3xl">
            Acompaña a Luisito durante sus cuatro resultados de aprendizaje en el SENA y descubre cómo transforma su formación en servicios microfinancieros en una empresa propia — <strong>MicroImpulso Barrio</strong> — con impacto en su vida personal, profesional y comunitaria.
          </p>
        </div>

        {/* Interactive Chapter Switcher (4 RAPs) */}
        <div
          role="tablist"
          aria-label="Capítulos por Resultado de Aprendizaje"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {LUISITO_CHAPTERS.map((item) => {
            const isActive = item.rapId === selectedRap;
            const u = pedagogicalUnits.find((p) => p.rapId === item.rapId);
            return (
              <button
                key={item.rapId}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectRap(item.rapId)}
                className={`text-left p-4 rounded-xl border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F7A47] ${
                  isActive
                    ? 'bg-[#14231D] text-white border-[#14231D]'
                    : 'bg-[#FFFFFF] text-[#14231D] border-[#DCE3DF] hover:border-[#0F7A47]'
                }`}
              >
                <div
                  className={`text-xs font-mono flex items-center justify-between gap-2 ${
                    isActive ? 'text-[#A7D7BE]' : 'text-[#4C5D55]'
                  }`}
                >
                  <span>{u?.codigoRap ?? item.rapId}</span>
                  <span className="tabular-nums">Semana {u?.semana ?? item.numero}</span>
                </div>
                <div className="mt-1.5 font-display text-base font-semibold whitespace-nowrap truncate">
                  {item.numero}. {item.tituloCorto}
                </div>
                <div
                  className={`mt-1 text-xs line-clamp-1 ${
                    isActive ? 'text-[#D6E6DD]' : 'text-[#4C5D55]'
                  }`}
                >
                  {u?.evidencia.nombre}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Editorial 2-Column Chapter Hero Split */}
      <section className="bg-[#FFFFFF] border border-[#DCE3DF] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-mono text-[#0F7A47] font-medium flex flex-wrap items-center gap-2">
                <span>Capítulo {chapter.numero}</span>
                <span aria-hidden="true">·</span>
                <span>{unit.codigoRap}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{unit.tiempoHoras} horas</span>
              </div>

              <h2 className="font-display text-2xl sm:text-[28px] leading-tight font-bold text-[#14231D]">
                {chapter.tituloHistoria}
              </h2>

              <p className="text-sm font-medium text-[#4C5D55]">
                Resultado de aprendizaje: {unit.nombreRap}.
              </p>

              <div className="space-y-3 text-[15px] leading-relaxed text-[#24352E]">
                <p>{chapter.contextoHistoria}</p>
                <p>{chapter.dilemaClave}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#EBF5EF] border border-[#C6E2D1]">
              <p className="text-xs font-semibold text-[#0A5A34]">
                Punto de giro con la formación SENA
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#14231D]">
                {chapter.puntoDeGiroSena}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative bg-[#14231D] min-h-[280px] lg:min-h-full flex flex-col">
            {!imgFailed[chapter.rapId] ? (
              <img
                src={chapter.imagenUrl}
                alt={chapter.imagenAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setImgFailed((prev) => ({ ...prev, [chapter.rapId]: true }))
                }
                className="w-full h-full object-cover flex-1"
              />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-[#D6E6DD] bg-gradient-to-br from-[#14231D] to-[#0A5A34]">
                <BookOpen className="w-10 h-10 mb-3 opacity-80" aria-hidden="true" />
                <p className="font-display text-lg font-semibold">
                  Capítulo {chapter.numero} · {chapter.tituloCorto}
                </p>
                <p className="text-xs mt-1 max-w-xs opacity-80">
                  {chapter.pieDeFoto}
                </p>
              </div>
            )}
            <div className="bg-gradient-to-t from-[#0D1814]/95 via-[#0D1814]/70 to-transparent px-6 py-4 absolute bottom-0 left-0 right-0">
              <p className="text-xs text-[#E8F1EC] leading-relaxed">
                {chapter.pieDeFoto}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real-Life Application: Personal, Profesional, Social */}
      <section className="bg-[#FFFFFF] border border-[#DCE3DF] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#4C5D55]">
              Transferencia a la vida real post-formación
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#14231D]">
              ¿Para qué le sirve este RAP a Luisito al egresar y cómo lo usa?
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Dimensiones de aplicación en la vida real"
            className="inline-flex items-center gap-1 p-1 bg-[#F6F8F7] border border-[#DCE3DF] rounded-xl self-start"
          >
            {DIMENSIONS.map((dim) => {
              const Icon = dim.icon;
              const isActive = activeDimension === dim.id;
              return (
                <button
                  key={dim.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveDimension(dim.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#0F7A47] border border-[#DCE3DF]'
                      : 'text-[#4C5D55] hover:text-[#14231D] border border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{dim.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#DCE3DF]">
          <div className="space-y-2">
            <p className="text-xs font-mono text-[#4C5D55]">01. Situación real al egresar</p>
            <h3 className="font-display text-base font-semibold text-[#14231D]">
              {dimApp.titulo}
            </h3>
            <p className="text-sm leading-relaxed text-[#4C5D55]">
              {dimApp.situacionReal}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono text-[#0F7A47]">02. Cómo lo usa Luisito</p>
            <h3 className="font-display text-base font-semibold text-[#14231D]">
              {dimApp.subtitulo}
            </h3>
            <p className="text-sm leading-relaxed text-[#24352E]">
              {dimApp.comoLoUsaLuisito}
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#F6F8F7] border border-[#DCE3DF] flex flex-col justify-between space-y-3">
            <div>
              <p className="text-xs font-mono text-[#0A5A34]">03. Resultado tangible</p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#14231D]">
                {dimApp.beneficioConcreto}
              </p>
            </div>
            <div className="pt-3 border-t border-[#DCE3DF] flex items-center gap-2 text-xs text-[#0A5A34] font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Alineado a {unit.evidencia.codigo}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Applied Interactive Simulation Lab for Current RAP */}
      <section className="bg-[#FFFFFF] border border-[#DCE3DF] rounded-2xl p-6 sm:p-8">
        <RapInteractiveLab rapId={selectedRap} />
      </section>

      {/* Bottom Action & Contextual Help Strip: Study Materials + Session Slides + Evidence */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCE3DF] rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-mono text-[#0F7A47] font-semibold">
              Ayudas para el aprendiz · Material de formación del programa
            </p>
            <h3 className="font-display text-xl font-bold text-[#14231D]">
              Consulta el sustento teórico antes de desarrollar tu evidencia
            </h3>
            <p className="text-sm text-[#4C5D55]">
              Pregunta orientadora para tu cuaderno o foro: <em>“{chapter.preguntaReflexion}”</em>
            </p>
          </div>

          <div className="divide-y divide-[#DCE3DF] border border-[#DCE3DF] rounded-xl">
            {chapterMaterials.map((mat) => (
              <div
                key={mat.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[#4C5D55]">
                    {mat.codigo} · {mat.unidadGuia} · {mat.tiempoLecturaMin} min
                  </p>
                  <p className="text-sm font-semibold text-[#14231D] mt-0.5">
                    {mat.titulo}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenMaterial(mat.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F7A47] bg-[#EBF5EF] hover:bg-[#D8EDE0] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Abrir material</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#14231D] text-white rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#A7D7BE]">
              Conexión curricular · Semana {unit.semana}
            </p>
            <h3 className="font-display text-xl font-bold">
              Evidencia: {unit.evidencia.nombre}
            </h3>
            <p className="text-sm text-[#D6E6DD] leading-relaxed">
              {unit.evidencia.descripcion}
            </p>
            <div className="text-xs font-mono text-[#A7D7BE] pt-1">
              {unit.evidencia.codigo} · {unit.instrumentoEvaluacion.tipo}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => onJumpToSession(selectedRap)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#14231D] bg-[#FFFFFF] hover:bg-[#EBF5EF] rounded-lg transition-colors whitespace-nowrap"
            >
              <Presentation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ver diapositivas Semana {unit.semana}</span>
            </button>

            <button
              type="button"
              onClick={() => onJumpToPlanning(selectedRap)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Ver en Planeación</span>
            </button>

            {nextChapter && (
              <button
                type="button"
                onClick={() => onSelectRap(nextChapter.rapId)}
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#A7D7BE] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Capítulo {nextChapter.numero}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
