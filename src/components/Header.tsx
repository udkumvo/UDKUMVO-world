import { useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { Currency, PageRoute, ThemeMode } from '../types';
import { ResilientImage } from './MediaPlate';

interface HeaderProps {
  route: PageRoute;
  theme: ThemeMode;
  currency: Currency;
  cartCount: number;
  onNavigate: (route: PageRoute, scrollToId?: string) => void;
  onSetTheme: (mode: ThemeMode) => void;
  onSetCurrency: (currency: Currency) => void;
  onOpenCart: () => void;
  onOpenCommission: () => void;
}

export function Header({
  route,
  theme,
  currency,
  cartCount,
  onNavigate,
  onSetTheme,
  onSetCurrency,
  onOpenCart,
  onOpenCommission,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; active: boolean; action: () => void }[] = [
    {
      label: 'Worlds',
      active: route.view === 'home' || route.view === 'world',
      action: () => onNavigate({ view: 'home' }, 'worlds'),
    },
    {
      label: 'Shop',
      active: route.view === 'shop',
      action: () => onNavigate({ view: 'shop' }),
    },
    {
      label: 'Courses',
      active: route.view === 'courses',
      action: () => onNavigate({ view: 'courses' }),
    },
    {
      label: 'Comics',
      active: route.view === 'comics',
      action: () => onNavigate({ view: 'comics' }),
    },
    {
      label: 'Commissions',
      active: false,
      action: () => onOpenCommission(),
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin h-16 flex items-center justify-between gap-gutter-sm sm:gap-gutter-md">
        <button
          type="button"
          onClick={() => {
            onNavigate({ view: 'home' }, 'top');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-gutter-sm shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary rounded-sm"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden bg-white border border-light-outline-variant dark:border-dark-outline-variant shrink-0">
            <ResilientImage
              src={ASSETS.logo}
              alt="UDKUMVO logo"
              className="w-full h-full object-cover brightness-105"
              loading="eager"
              accentHex="#B7C4FF"
            />
          </div>
          <span className="font-display text-headline-md text-light-on-surface dark:text-dark-on-surface tracking-tight">
            UDKUMVO
          </span>
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary rounded-sm ${
                item.active
                  ? 'text-light-on-surface dark:text-dark-on-surface underline underline-offset-8 decoration-light-primary/60 dark:decoration-dark-primary/60'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          {/* Dark / Bright Mode Switch */}
          <div
            className="inline-flex items-center rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-0.5 sm:p-gutter-xs"
            role="group"
            aria-label="Theme mode selector"
          >
            <button
              type="button"
              onClick={() => onSetTheme('dark')}
              aria-pressed={theme === 'dark'}
              aria-label="Dark mode"
              title="Dark mode"
              className={`inline-flex items-center justify-center px-2 py-1 rounded-full transition-colors duration-state-change ${
                theme === 'dark'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSetTheme('light')}
              aria-pressed={theme === 'light'}
              aria-label="Bright mode"
              title="Bright mode"
              className={`inline-flex items-center justify-center px-2 py-1 rounded-full transition-colors duration-state-change ${
                theme === 'light'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Manual Currency Switch */}
          <div
            className="inline-flex items-center rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-0.5 sm:p-gutter-xs"
            role="group"
            aria-label="Currency selector"
          >
            <button
              type="button"
              onClick={() => onSetCurrency('BDT')}
              aria-pressed={currency === 'BDT'}
              className={`px-2 sm:px-gutter-sm py-1 rounded-full font-mono text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                currency === 'BDT'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              BDT
            </button>
            <button
              type="button"
              onClick={() => onSetCurrency('USD')}
              aria-pressed={currency === 'USD'}
              className={`px-2 sm:px-gutter-sm py-1 rounded-full font-mono text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                currency === 'USD'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              USD
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'account' })}
            className={`hidden sm:inline-flex items-center px-gutter-md py-gutter-sm rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
              route.view === 'account'
                ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            Account
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary shrink-0"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-[10px] font-medium flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface"
          >
            {mobileMenuOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface px-gutter-md py-gutter-md flex flex-col gap-gutter-xs">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                item.action();
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-gutter-md py-gutter-sm rounded-md font-label text-label-lg transition-colors ${
                item.active
                  ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onNavigate({ view: 'account' });
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-gutter-md py-gutter-sm rounded-md font-label text-label-lg transition-colors ${
              route.view === 'account'
                ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
            }`}
          >
            Account
          </button>
        </div>
      )}
    </header>
  );
}
