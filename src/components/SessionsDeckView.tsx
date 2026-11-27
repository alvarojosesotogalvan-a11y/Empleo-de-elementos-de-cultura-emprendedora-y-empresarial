import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { WEEKLY_SESSIONS } from '../data/senaCaseData';
import { RapId } from '../types/curriculum';

interface SessionsDeckViewProps {
  selectedRap: RapId;
  onSelectRap: (rapId: RapId) => void;
  onOpenMaterial: (materialId: string) => void;
  focusMode: boolean;
  onToggleFocusMode: (value: boolean) => void;
}

export function SessionsDeckView({
  selectedRap,
  onSelectRap,
  onOpenMaterial,
  focusMode,
  onToggleFocusMode,
}: SessionsDeckViewProps) {
  const session =
    WEEKLY_SESSIONS.find((s) => s.rapId === selectedRap) ?? WEEKLY_SESSIONS[0];
  const [slideIndex, setSlideIndex] = useState(0);
  const [showInstructorNotes, setShowInstructorNotes] = useState(true);

  useEffect(() => {
    setSlideIndex(0);
  }, [selectedRap]);

  const totalSlides = session.slides.length;
  const currentSlide = session.slides[slideIndex] ?? session.slides[0];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setSlideIndex((idx) => Math.min(idx + 1, totalSlides - 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex((idx) => Math.max(idx - 1, 0));
      } else if (e.key === 'Escape' && focusMode) {
        onToggleFocusMode(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [totalSlides, focusMode, onToggleFocusMode]);

  const goPrev = () => setSlideIndex((idx) => Math.max(idx - 1, 0));
  const goNext = () => setSlideIndex((idx) => Math.min(idx + 1, totalSlides - 1));

  const slideStage = (
    <div className="bg-[#14231D] text-white rounded-2xl border border-[#243B31] overflow-hidden flex flex-col">
      {/* Slide Top Metadata Strip */}
      <div className="px-6 sm:px-8 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#A7D7BE]">
        <span>{currentSlide.kicker}</span>
        <div className="flex items-center gap-4 tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{currentSlide.duracionMinutos} min</span>
          </span>
          <span>
            Diapositiva {currentSlide.numero} / {totalSlides}
          </span>
        </div>
      </div>

      {/* Main Slide Canvas (16:9 feel, generous breathing room) */}
      <div className="p-6 sm:p-10 lg:p-12 min-h-[430px] flex flex-col justify-between gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
          <div
            className={
              currentSlide.imagenUrl ? 'lg:col-span-7 space-y-5' : 'lg:col-span-12 space-y-6'
            }
          >
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight text-white">
              {currentSlide.titulo}
            </h2>

            {currentSlide.subtitulo && (
              <p className="text-sm sm:text-base text-[#D6E6DD] leading-relaxed max-w-3xl">
                {currentSlide.subtitulo}
              </p>
            )}

            {currentSlide.puntos && currentSlide.puntos.length > 0 && (
              <div
                className={`grid grid-cols-1 ${
                  !currentSlide.imagenUrl && currentSlide.puntos.length >= 3
                    ? 'md:grid-cols-2'
                    : ''
                } gap-4 pt-1`}
              >
                {currentSlide.puntos.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.06] border border-white/10 space-y-1.5"
                  >
                    <p className="text-sm font-semibold text-[#A7D7BE]">
                      {idx + 1}. {pt.titulo}
                    </p>
                    <p className="text-sm text-[#EAF2EE] leading-relaxed">
                      {pt.detalle}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {currentSlide.destacado && (
              <div className="p-4 rounded-xl bg-[#0F7A47]/30 border border-[#34A46B]/40">
                <p className="text-xs font-mono font-semibold text-[#A7D7BE]">
                  {currentSlide.destacado.etiqueta}
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-white leading-relaxed">
                  {currentSlide.destacado.contenido}
                </p>
              </div>
            )}
          </div>

          {currentSlide.imagenUrl && (
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 aspect-[16/10] bg-[#0B1410]">
                <img
                  src={currentSlide.imagenUrl}
                  alt={currentSlide.imagenAlt ?? currentSlide.titulo}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>

        {/* Slide Controls Bar */}
        <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={slideIndex === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={slideIndex === totalSlides - 1}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F7A47] hover:bg-[#139155] disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {currentSlide.materialAyudaId && (
              <button
                type="button"
                onClick={() => onOpenMaterial(currentSlide.materialAyudaId!)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-[#D6E6DD] transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Ayuda · Material de formación</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowInstructorNotes((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-[#D6E6DD] transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{showInstructorNotes ? 'Ocultar guion' : 'Ver guion instructor'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFocusMode(!focusMode)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-white/20 hover:bg-white/10 text-white transition-colors whitespace-nowrap"
            >
              {focusMode ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Salir enfoque</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Modo proyección</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (focusMode) {
    return (
      <div className="fixed inset-0 z-40 bg-[#0B1410] overflow-y-auto p-4 sm:p-8 flex flex-col justify-center">
        <div className="max-w-[1260px] w-full mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#A7D7BE]">
            <span>
              Semana {session.semana} · {session.titulo}
            </span>
            <span>Usa las flechas ← y → del teclado para avanzar · ESC para salir</span>
          </div>
          {slideStage}
          {showInstructorNotes && (
            <div className="p-5 rounded-xl bg-[#14231D] border border-white/15 text-[#D6E6DD]">
              <p className="text-xs font-mono font-semibold text-[#A7D7BE]">
                Guion sugerido para el instructor (no proyectar al compartir pestaña)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed">
                {currentSlide.notasInstructor}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#4C5D55]">
            Encuentros sincrónicos semanales · Competencia 240201529
          </p>
          <h1 className="font-display text-3xl font-bold text-[#14231D]">
            Sesiones en Línea y Diapositivas de Orientación
          </h1>
          <p className="text-sm text-[#4C5D55] max-w-2xl">
            Selecciona la semana a orientar. Cada sesión integra la historia de Luisito, la fundamentación técnica, la orientación de la evidencia y el guion pedagógico del instructor.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Semanas de sesión en línea"
          className="inline-flex items-center gap-1 p-1 bg-[#FFFFFF] border border-[#DCE3DF] rounded-xl self-start"
        >
          {WEEKLY_SESSIONS.map((s) => {
            const active = s.rapId === selectedRap;
            return (
              <button
                key={s.rapId}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onSelectRap(s.rapId)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F7A47] text-white'
                    : 'text-[#4C5D55] hover:text-[#14231D]'
                }`}
              >
                Semana {s.semana}
              </button>
            );
          })}
        </div>
      </div>

      {/* Session Overview Strip */}
      <div className="bg-[#FFFFFF] border border-[#DCE3DF] rounded-xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#14231D]">{session.titulo}</p>
          <p className="text-xs text-[#4C5D55] mt-0.5">{session.objetivoSesion}</p>
        </div>
        <div className="text-xs font-mono text-[#4C5D55] tabular-nums whitespace-nowrap">
          {session.fechaSugerida} · {session.duracionTotalMin} min · {totalSlides} diapositivas
        </div>
      </div>

      {/* Main Presentation Stage */}
      {slideStage}

      {/* Slide Index Thumbnails + Instructor Script */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCE3DF] rounded-xl p-5 space-y-3">
          <p className="text-xs font-mono text-[#4C5D55]">
            Índice de diapositivas · Semana {session.semana}
          </p>
          <div className="divide-y divide-[#DCE3DF]">
            {session.slides.map((sl, idx) => {
              const isCurrent = idx === slideIndex;
              return (
                <button
                  key={sl.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  className={`w-full text-left py-3 px-3 rounded-lg flex items-center justify-between gap-4 transition-colors ${
                    isCurrent
                      ? 'bg-[#EBF5EF] text-[#0A5A34]'
                      : 'hover:bg-[#F6F8F7] text-[#14231D]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs mr-2.5 tabular-nums opacity-75">
                      0{sl.numero}
                    </span>
                    <span className="text-sm font-medium">{sl.titulo}</span>
                  </div>
                  <span className="font-mono text-xs text-[#4C5D55] tabular-nums whitespace-nowrap shrink-0">
                    {sl.duracionMinutos} min
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {showInstructorNotes && (
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#DCE3DF] rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-mono font-semibold text-[#0F7A47]">
                Guion Pedagógico del Instructor
              </p>
              <span className="text-xs font-mono text-[#4C5D55] tabular-nums">
                Diapositiva 0{currentSlide.numero}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#24352E]">
              {currentSlide.notasInstructor}
            </p>
            <div className="pt-3 border-t border-[#DCE3DF] text-xs text-[#4C5D55]">
              Atajo de teclado: usa <span className="font-mono text-[#14231D]">←</span> y{' '}
              <span className="font-mono text-[#14231D]">→</span> para cambiar de diapositiva durante la videollamada.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
