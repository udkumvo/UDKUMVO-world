import { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';

export const BKASH_NUMBER = '01874244220';
export const WHATSAPP_URL = 'https://wa.me/8801874244220';

export function buildWhatsAppOrderUrl(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * Clean inline SVG bKash origami bird logo mark (official magenta #E2136E).
 */
export function BkashLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const iconClass = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';
  const textClass = size === 'sm' ? 'text-body-md' : 'text-title-md';

  return (
    <span className="inline-flex items-center gap-1.5 shrink-0 select-none" aria-label="bKash">
      <svg
        viewBox="0 0 48 48"
        className={iconClass}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M22.8 7.5L12.6 25.2L25.8 27.6L22.8 7.5Z" fill="#E2136E" />
        <path d="M22.8 7.5L25.8 27.6L35.2 21.8L22.8 7.5Z" fill="#D12053" />
        <path d="M12.6 25.2L20.4 38.5L25.8 27.6L12.6 25.2Z" fill="#B51256" />
        <path d="M25.8 27.6L35.2 21.8L38.4 25.4L29.6 31.8L25.8 27.6Z" fill="#E2136E" />
        <path d="M20.4 38.5L29.6 31.8L25.8 27.6L20.4 38.5Z" fill="#9E0B4A" />
        <path d="M12.6 25.2L7.2 23.6L17.4 17.2L12.6 25.2Z" fill="#C9185C" />
        <path d="M35.2 21.8L41.5 22.8L38.4 25.4L35.2 21.8Z" fill="#A0104E" />
      </svg>
      <span className={`font-title font-bold tracking-tight text-[#E2136E] ${textClass}`}>
        bKash
      </span>
    </span>
  );
}

interface CopyNumberButtonProps {
  compact?: boolean;
}

export function CopyPaymentNumberButton({ compact = false }: CopyNumberButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BKASH_NUMBER);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const input = document.createElement('input');
      input.value = BKASH_NUMBER;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copy bKash & WhatsApp number"
      className={`inline-flex items-center gap-1.5 font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 ${
        compact
          ? 'text-label-sm text-light-on-surface dark:text-dark-on-surface hover:text-[#E2136E]'
          : 'px-2.5 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-[#E2136E]'
      }`}
    >
      <span>{BKASH_NUMBER}</span>
      {copied ? (
        <Check className="w-3.5 h-3.5 text-[#E2136E]" aria-hidden="true" />
      ) : (
        <Copy className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
      )}
    </button>
  );
}

interface WhatsAppActionLinkProps {
  message?: string;
  label?: string;
  variant?: 'inline' | 'button';
}

export function WhatsAppActionLink({
  message,
  label = 'WhatsApp',
  variant = 'inline',
}: WhatsAppActionLinkProps) {
  const href = message ? buildWhatsAppOrderUrl(message) : WHATSAPP_URL;

  if (variant === 'button') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-gutter-sm rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-[#25D366]/25 transition-colors whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80]" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-[#16A34A] dark:hover:text-[#4ADE80] transition-colors whitespace-nowrap shrink-0"
    >
      <MessageCircle className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
