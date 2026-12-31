import { Instagram } from 'lucide-react';
import { WORLDS } from '../data/catalog';
import { InfoModalKey } from '../types';
import { BkashLogo, CopyPaymentNumberButton, WhatsAppActionLink } from './PaymentInfo';

interface FooterProps {
  onOpenInfo: (key: InfoModalKey) => void;
}

const FOOTER_LINKS: { key: InfoModalKey; label: string }[] = [
  { key: 'about', label: 'About' },
  { key: 'contact', label: 'Contact' },
  { key: 'privacy', label: 'Privacy' },
  { key: 'terms', label: 'Terms' },
  { key: 'refunds', label: 'Refunds' },
];

export function Footer({ onOpenInfo }: FooterProps) {
  const instagramWorlds = WORLDS.filter((w) => w.instagramUrl && w.instagramHandle);

  return (
    <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-display text-headline-md text-light-on-surface dark:text-dark-on-surface">
              UDKUMVO
            </span>
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              One account · One cart · English (Bangla-ready)
            </span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-gutter-lg">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.key}
                type="button"
                onClick={() => onOpenInfo(link.key)}
                className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* bKash & WhatsApp Payment / Contact Row */}
        <div className="pt-gutter-md border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <BkashLogo size="sm" />
            <CopyPaymentNumberButton />
            <WhatsAppActionLink label="WhatsApp: 01874244220" />
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Use this same WhatsApp number for contact, orders &amp; getting files after payment.
          </span>
        </div>

        {/* Instagram Handles Row */}
        <div className="pt-gutter-md border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap shrink-0">
            <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Instagram</span>
          </span>
          <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs">
            {instagramWorlds.map((world) => (
              <a
                key={world.id}
                href={world.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
              >
                {world.instagramHandle}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
