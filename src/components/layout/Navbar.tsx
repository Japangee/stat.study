import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Home,
  Menu,
  X,
} from 'lucide-react';
import { SubjectSwitcher } from '@/components/common/SubjectSwitcher';
import { useSubject } from '@/context/SubjectContext';
import { ThemeToggle } from './ThemeToggle';

interface NavItem {
  to: string;
  label: string;
  icon: typeof Home;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '홈', icon: Home, end: true },
  { to: '/wiki', label: '개념 위키', icon: BookOpen },
  { to: '/quiz', label: '퀴즈·오답노트', icon: ClipboardCheck },
  { to: '/simulator', label: '시뮬레이터', icon: Activity },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { subject, setSubject } = useSubject();

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    [
      'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap',
      isActive
        ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-slate-100',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          end
          onClick={() => setMobileMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white shadow-sm dark:bg-sky-500">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <span className="block truncate text-base font-bold tracking-tight">
              Stat.Study
            </span>
            <span className="hidden truncate text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
              통계 · Java 학습 허브
            </span>
          </div>
        </NavLink>

        <nav aria-label="주요 메뉴" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClassName}>
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <SubjectSwitcher value={subject} onChange={setSubject} size="sm" />
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="모바일 메뉴"
          className="space-y-3 border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="flex items-center justify-between gap-2 sm:hidden">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              학습 과목
            </span>
            <SubjectSwitcher value={subject} onChange={setSubject} size="sm" />
          </div>
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={linkClassName}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
