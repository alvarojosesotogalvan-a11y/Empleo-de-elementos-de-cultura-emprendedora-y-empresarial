import { Presentation } from 'lucide-react';
import { AppSection } from '../types/curriculum';

interface TopBarProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  onLaunchPresentation: () => void;
}

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'caso', label: 'Estudio de Caso' },
  { id: 'sesiones', label: 'Sesiones en Línea' },
  { id: 'planeacion', label: 'Planeación' },
  { id: 'materiales', label: 'Materiales' },
];

export function TopBar({
  activeSection,
  onSelectSection,
  onLaunchPresentation,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#DCE3DF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectSection('caso')}
          className="font-display text-lg font-bold tracking-tight text-[#14231D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F7A47]"
        >
          Ruta de Luisito
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F7A47] ${
                  isActive
                    ? 'text-[#0F7A47]'
                    : 'text-[#4C5D55] hover:text-[#14231D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F7A47]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onLaunchPresentation}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F7A47] hover:bg-[#0A5A34] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F7A47]"
          >
            <Presentation className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Presentar Sesión</span>
          </button>
        </div>
      </div>

      {/* Mobile horizontal navigation bar keeping sticky footprint compact */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden border-t border-[#DCE3DF] bg-[#FFFFFF] px-4 py-1.5 flex items-center gap-5 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive ? 'text-[#0F7A47] font-semibold' : 'text-[#4C5D55]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
