import { useEffect, useState } from 'react';
import { CaseStudyView } from './components/CaseStudyView';
import { MaterialDrawer } from './components/MaterialDrawer';
import { MaterialsLibraryView } from './components/MaterialsLibraryView';
import { PedagogicalMapView } from './components/PedagogicalMapView';
import { SessionsDeckView } from './components/SessionsDeckView';
import { TopBar } from './components/TopBar';
import {
  PEDAGOGICAL_UNITS,
  PROGRAM_META,
  STUDY_MATERIALS,
} from './data/senaCaseData';
import { AppSection, PedagogicalUnit, RapId } from './types/curriculum';

const STORAGE_KEY = 'sena_240201529_pedagogical_units_v1';

function loadInitialUnits(): PedagogicalUnit[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return PEDAGOGICAL_UNITS;
    const parsed = JSON.parse(saved) as PedagogicalUnit[];
    if (Array.isArray(parsed) && parsed.length === PEDAGOGICAL_UNITS.length) {
      return parsed;
    }
  } catch {
    // Fallback to defaults if storage is unavailable or corrupted
  }
  return PEDAGOGICAL_UNITS;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('caso');
  const [selectedRap, setSelectedRap] = useState<RapId>('RAP-01');
  const [planningFilter, setPlanningFilter] = useState<RapId | 'ALL'>('ALL');
  const [activeMaterialId, setActiveMaterialId] = useState<string | null>(null);
  const [presentationFocus, setPresentationFocus] = useState(false);
  const [pedagogicalUnits, setPedagogicalUnits] =
    useState<PedagogicalUnit[]>(loadInitialUnits);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pedagogicalUnits));
    } catch {
      // Ignore storage quota errors
    }
  }, [pedagogicalUnits]);

  const activeMaterial = activeMaterialId
    ? STUDY_MATERIALS.find((m) => m.id === activeMaterialId) ?? null
    : null;

  const handleSelectSection = (section: AppSection) => {
    setActiveSection(section);
    setPresentationFocus(false);
    if (section === 'planeacion') {
      setPlanningFilter('ALL');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchPresentation = () => {
    setActiveSection('sesiones');
    setPresentationFocus(true);
  };

  const handleJumpToSession = (rapId: RapId) => {
    setSelectedRap(rapId);
    setActiveSection('sesiones');
    setPresentationFocus(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToPlanning = (rapId: RapId) => {
    setPlanningFilter(rapId);
    setActiveSection('planeacion');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToCase = (rapId: RapId) => {
    setSelectedRap(rapId);
    setActiveSection('caso');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateUnit = (updated: PedagogicalUnit) => {
    setPedagogicalUnits((prev) =>
      prev.map((u) => (u.rapId === updated.rapId ? updated : u))
    );
  };

  const handleResetUnits = () => {
    setPedagogicalUnits(PEDAGOGICAL_UNITS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F7] text-[#14231D]">
      <TopBar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onLaunchPresentation={handleLaunchPresentation}
      />

      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeSection === 'caso' && (
          <CaseStudyView
            selectedRap={selectedRap}
            onSelectRap={setSelectedRap}
            pedagogicalUnits={pedagogicalUnits}
            onOpenMaterial={(id) => setActiveMaterialId(id)}
            onJumpToSession={handleJumpToSession}
            onJumpToPlanning={handleJumpToPlanning}
          />
        )}

        {activeSection === 'sesiones' && (
          <SessionsDeckView
            selectedRap={selectedRap}
            onSelectRap={setSelectedRap}
            onOpenMaterial={(id) => setActiveMaterialId(id)}
            focusMode={presentationFocus}
            onToggleFocusMode={setPresentationFocus}
          />
        )}

        {activeSection === 'planeacion' && (
          <PedagogicalMapView
            key={planningFilter}
            units={pedagogicalUnits}
            initialFilterRap={planningFilter}
            onUpdateUnit={handleUpdateUnit}
            onResetUnits={handleResetUnits}
            onOpenMaterial={(id) => setActiveMaterialId(id)}
            onJumpToCase={handleJumpToCase}
          />
        )}

        {activeSection === 'materiales' && (
          <MaterialsLibraryView
            onOpenMaterial={(id) => setActiveMaterialId(id)}
          />
        )}
      </main>

      <footer className="border-t border-[#DCE3DF] bg-[#FFFFFF] mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#4C5D55]">
          <div>
            <span className="font-semibold text-[#14231D]">
              {PROGRAM_META.programa}
            </span>
            <span aria-hidden="true"> · </span>
            <span>Competencia {PROGRAM_META.competenciaCodigo}</span>
            <span aria-hidden="true"> · </span>
            <span>{PROGRAM_META.estadoSincronizacion}</span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectSection('caso')}
              className="hover:text-[#14231D] transition-colors whitespace-nowrap"
            >
              Estudio de Caso
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('sesiones')}
              className="hover:text-[#14231D] transition-colors whitespace-nowrap"
            >
              Sesiones
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('planeacion')}
              className="hover:text-[#14231D] transition-colors whitespace-nowrap"
            >
              Planeación
            </button>
            <button
              type="button"
              onClick={() => handleSelectSection('materiales')}
              className="hover:text-[#14231D] transition-colors whitespace-nowrap"
            >
              Materiales
            </button>
          </div>
        </div>
      </footer>

      <MaterialDrawer
        material={activeMaterial}
        onClose={() => setActiveMaterialId(null)}
        onOpenFullLibrary={() => handleSelectSection('materiales')}
      />
    </div>
  );
}
