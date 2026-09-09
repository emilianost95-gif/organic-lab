import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { MobileBottomNav, MobileMenu, MobileTopBar, useMobileMenu } from './MobileNav';

export function AppShell() {
  const { open, openMenu, closeMenu } = useMobileMenu();
  const { pathname } = useLocation();

  // Al cambiar de sección, volver arriba (si no, se navega "a mitad de página").
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopBar onOpenMenu={openMenu} />
        <main
          id="contenido"
          tabIndex={-1}
          className="mx-auto w-full max-w-5xl flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-10 lg:pb-12 lg:pt-10"
        >
          <Outlet />
        </main>
      </div>

      <MobileMenu open={open} onClose={closeMenu} />
      <MobileBottomNav />
    </div>
  );
}
