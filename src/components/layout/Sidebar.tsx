import { NavLink } from 'react-router-dom';
import { BRAND_ICON, NAV_ITEMS } from '@/data/navigation';
import { cn } from '@/utils/cn';

export function Sidebar() {
  const Brand = BRAND_ICON;

  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-lab-900/60 lg:flex lg:flex-col">
      <div className="flex items-center gap-3 px-5 py-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Brand size={22} aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-bold tracking-wide text-white">ORGANIC LAB</p>
          <p className="text-[11px] text-slate-400">Química orgánica interactiva</p>
        </div>
      </div>

      <nav aria-label="Navegación principal" className="flex-1 overflow-y-auto px-3 pb-6">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition duration-150',
                    isActive
                      ? 'bg-accent/10 font-semibold text-accent'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-100',
                  )
                }
              >
                <Icon size={18} aria-hidden="true" />
                <span className="truncate">{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <p className="border-t border-white/10 px-5 py-4 text-[11px] leading-relaxed text-slate-400">
        Proyecto escolar de Ciencias Naturales.
        <br />
        Funciona sin conexión a internet.
      </p>
    </aside>
  );
}
