import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND_ICON, NAV_ITEMS } from '@/data/navigation';
import { cn } from '@/utils/cn';

const PRIMARY = NAV_ITEMS.filter((item) => item.primary);

export function MobileTopBar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const Brand = BRAND_ICON;
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-lab-950/90 px-4 py-3 backdrop-blur lg:hidden">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Brand size={18} aria-hidden="true" />
        </span>
        <span className="text-sm font-bold tracking-wide text-white">ORGANIC LAB</span>
      </div>
      <button
        type="button"
        onClick={onOpenMenu}
        className="rounded-lg p-2 text-slate-300 transition hover:bg-white/5 hover:text-white"
        aria-label="Abrir menú de secciones"
      >
        <Menu size={20} aria-hidden="true" />
      </button>
    </header>
  );
}

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Accesos rápidos"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-lab-950/95 backdrop-blur lg:hidden"
    >
      <ul className="flex">
        {PRIMARY.map(({ path, short, icon: Icon }) => (
          <li key={path} className="flex-1">
            <NavLink
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-1 px-1 py-2.5 text-[11px] transition',
                  isActive ? 'text-accent' : 'text-slate-400 hover:text-slate-200',
                )
              }
            >
              <Icon size={19} aria-hidden="true" />
              {short}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const location = useLocation();

  // Cerrar al navegar
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <button
        type="button"
        className="absolute inset-0 h-full w-full bg-black/70"
        onClick={onClose}
        aria-label="Cerrar menú"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Todas las secciones"
        className="absolute right-0 top-0 h-full w-72 animate-fade-up overflow-y-auto border-l border-white/10 bg-lab-900 p-4"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-white">Secciones</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
            aria-label="Cerrar menú"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm',
                    isActive
                      ? 'bg-accent/10 font-semibold text-accent'
                      : 'text-slate-300 hover:bg-white/5',
                  )
                }
              >
                <Icon size={18} aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function useMobileMenu() {
  const [open, setOpen] = useState(false);
  return { open, openMenu: () => setOpen(true), closeMenu: () => setOpen(false) };
}
