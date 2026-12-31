import { useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatMoney } from '../data/catalog';
import { CartItem, Currency } from '../types';
import {
  BKASH_NUMBER,
  BkashLogo,
  CopyPaymentNumberButton,
  WhatsAppActionLink,
} from './PaymentInfo';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  currency: Currency;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: (region: string, bkashTrxId?: string) => string;
}

export function CartDrawer({
  open,
  items,
  currency,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const [region, setRegion] = useState<
    'Dhaka Metro' | 'Outside Dhaka (BD)' | 'International (Digital Only)'
  >('Dhaka Metro');
  const [bkashTrxId, setBkashTrxId] = useState('');
  const [lastOrderMessage, setLastOrderMessage] = useState<string | null>(null);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  if (!open) return null;

  const hasPhysical = items.some((i) => i.format === 'Physical');
  const subtotalBdt = items.reduce((sum, i) => sum + i.priceBdt * i.quantity, 0);
  const subtotalUsd = items.reduce((sum, i) => sum + i.priceUsd * i.quantity, 0);
  const shippingBdt = hasPhysical
    ? region === 'Dhaka Metro'
      ? 120
      : region === 'Outside Dhaka (BD)'
      ? 200
      : 0
    : 0;
  const shippingUsd = hasPhysical
    ? region === 'Dhaka Metro'
      ? 1
      : region === 'Outside Dhaka (BD)'
      ? 2
      : 0
    : 0;

  const totalText = formatMoney(subtotalBdt + shippingBdt, subtotalUsd + shippingUsd, currency);
  const itemSummary = items.map((i) => `${i.title} x${i.quantity}`).join(', ');
  const draftWaMessage = `Hello UDKUMVO, I'd like to place an order / confirm bKash payment:\nItems: ${itemSummary}\nTotal: ${totalText}${
    hasPhysical ? `\nRegion: ${region}` : ''
  }${bkashTrxId.trim() ? `\nbKash TrxID: ${bkashTrxId.trim()}` : ''}`;

  const handlePlaceOrder = () => {
    const trx = bkashTrxId.trim() || undefined;
    const summary = items.map((i) => `${i.title} x${i.quantity}`).join(', ');
    const orderId = onCheckout(region, trx);
    setLastOrderId(orderId);
    setLastOrderMessage(
      `Hello UDKUMVO, I placed Order ${orderId}.\nItems: ${summary}\nTotal: ${totalText}${
        hasPhysical ? `\nRegion: ${region}` : ''
      }${trx ? `\nbKash TrxID: ${trx}` : ''}\nPlease confirm payment and send my files.`
    );
    setBkashTrxId('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-dark-surface/70 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 w-full max-w-md h-full bg-light-surface dark:bg-dark-surface border-l border-light-outline-variant dark:border-dark-outline-variant flex flex-col animate-drawer-enter"
      >
        <header className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Shared Cart
            </h2>
            <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {items.reduce((sum, i) => sum + i.quantity, 0)} items across UDKUMVO worlds
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-md flex flex-col gap-gutter-md">
          {lastOrderId && items.length === 0 ? (
            <div className="my-auto py-section text-center flex flex-col items-center gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-light-primary/15 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Order {lastOrderId} saved
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs">
                After completing bKash payment to <span className="font-mono">{BKASH_NUMBER}</span>,
                message us on WhatsApp with your Order ID or payment screenshot to receive your
                files.
              </p>
              <div className="flex flex-col items-center gap-gutter-sm">
                {lastOrderMessage && (
                  <WhatsAppActionLink
                    message={lastOrderMessage}
                    label="Send order on WhatsApp"
                    variant="button"
                  />
                )}
                <button
                  type="button"
                  onClick={() => {
                    setLastOrderId(null);
                    setLastOrderMessage(null);
                  }}
                  className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  Done
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="my-auto py-section text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Your cart is empty
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs">
                Add prints, downloadable assets, 3D packs, digital comics, or courses from any
                world.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-gutter-md rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-gutter-sm"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[11px]" style={{ color: item.accentHex }}>
                      {item.category} · {item.format}
                    </span>
                    <h3 className="font-title text-body-lg font-bold text-light-on-surface dark:text-dark-on-surface leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="p-1 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-gutter-md pt-1">
                  <div className="inline-flex items-center rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                      className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center font-mono text-label-sm tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                      className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="font-mono text-label-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {formatMoney(
                      item.priceBdt * item.quantity,
                      item.priceUsd * item.quantity,
                      currency
                    )}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex flex-col gap-gutter-md">
            {/* bKash Payment & WhatsApp Delivery Block */}
            <div className="p-gutter-sm rounded-md border border-[#E2136E]/35 bg-[#E2136E]/[0.05] flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <BkashLogo size="sm" />
                <CopyPaymentNumberButton />
              </div>
              <p className="font-body text-[12px] leading-snug text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Pay via bKash to <span className="font-mono tabular-nums">{BKASH_NUMBER}</span>.
                Same number on WhatsApp for contact, orders &amp; receiving files after payment.
              </p>
              <input
                type="text"
                value={bkashTrxId}
                onChange={(e) => setBkashTrxId(e.target.value)}
                placeholder="bKash TrxID (optional)"
                aria-label="bKash Transaction ID"
                className="mt-1 px-2.5 py-1.5 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface"
              />
            </div>

            {hasPhysical && (
              <label className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Delivery region
                </span>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value as typeof region)}
                  className="px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
                >
                  <option value="Dhaka Metro">Dhaka Metro ({formatMoney(120, 1, currency)})</option>
                  <option value="Outside Dhaka (BD)">
                    Outside Dhaka, BD ({formatMoney(200, 2, currency)})
                  </option>
                  <option value="International (Digital Only)">
                    International (Digital items only)
                  </option>
                </select>
              </label>
            )}

            <div className="flex flex-col gap-1 text-body-md">
              <div className="flex items-center justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatMoney(subtotalBdt, subtotalUsd, currency)}
                </span>
              </div>
              {hasPhysical && (
                <div className="flex items-center justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span>Shipping</span>
                  <span className="font-mono tabular-nums">
                    {shippingBdt === 0 ? 'Included' : formatMoney(shippingBdt, shippingUsd, currency)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-bold">
                <span>Total ({currency})</span>
                <span className="font-mono text-title-md tabular-nums">{totalText}</span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Save order
              </button>
              <WhatsAppActionLink
                message={draftWaMessage}
                label="Order / send payment proof on WhatsApp"
                variant="button"
              />
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
}
