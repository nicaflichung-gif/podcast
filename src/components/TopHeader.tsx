import { Download } from 'lucide-react';

export type AppTab =
  | 'transcript'
  | 'interviewers'
  | 'mindmap'
  | 'hosts-expertise'
  | 'dan-expertise'
  | 'glossary';

interface TopHeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenExport: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'transcript', label: 'Transcrição' },
  { id: 'interviewers', label: 'Entrevistadores' },
  { id: 'mindmap', label: 'Mapa Mental' },
  { id: 'hosts-expertise', label: 'Expertises dos Hosts' },
  { id: 'dan-expertise', label: 'Expertise do Dan' },
  { id: 'glossary', label: 'Glossário' },
];

export function TopHeader({ activeTab, onSelectTab, onOpenExport }: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          CaktoCast #23
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-slate-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-emerald-600"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Exportar
          </button>
        </div>
      </div>

      <nav
        aria-label="Navegação móvel"
        className="flex lg:hidden items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'text-emerald-700 font-semibold' : 'text-slate-600'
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
