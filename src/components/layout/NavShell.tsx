'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, ClipboardCheck, MessageCircle, TrendingUp } from 'lucide-react';
import { ReactNode } from 'react';

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Check-In', href: '/check-in', icon: ClipboardCheck },
  { label: 'Chat', href: '/chat', icon: MessageCircle },
  { label: 'Insights', href: '/insights', icon: TrendingUp },
];

export default function NavShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      {/* Skip-to-content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-bg-card focus:text-text-primary focus:rounded-md focus:shadow-card focus:outline-none"
      >
        Skip to content
      </a>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-60 md:fixed md:inset-y-0 bg-bg-sidebar border-r border-border-default">
        <div className="flex items-center h-16 px-6">
          <span className="text-xl font-semibold text-text-primary tracking-tight">
            Pal
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium
                  transition-colors duration-150
                  ${isActive
                    ? 'bg-sage-100 text-text-primary border-l-[3px] border-sage-300 -ml-px'
                    : 'text-text-secondary hover:bg-bg-tinted-sage hover:text-text-primary'
                  }
                `}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content area */}
      <main
        id="main-content"
        className="flex-1 md:ml-60 pb-20 md:pb-0"
      >
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-bg-sidebar/85 backdrop-blur-md border-t border-border-default shadow-nav"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-lg
                  transition-colors duration-150 min-w-[56px]
                  ${isActive
                    ? 'text-text-primary bg-sage-100'
                    : 'text-text-secondary hover:text-text-primary'
                  }
                `}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
                <span className="text-[11px] font-medium leading-tight">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
