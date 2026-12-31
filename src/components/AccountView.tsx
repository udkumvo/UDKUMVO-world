import { useState } from 'react';
import { formatMoney, PORTFOLIO_PROJECTS } from '../data/catalog';
import { CommissionRequest, Currency, OrderRecord, PageRoute, PortfolioProject } from '../types';
import { BKASH_NUMBER, BkashLogo, WhatsAppActionLink } from './PaymentInfo';

interface AccountViewProps {
  currency: Currency;
  orders: OrderRecord[];
  commissions: CommissionRequest[];
  bookmarkedIds: string[];
  aiWaitlistEmail: string | null;
  onNavigate: (route: PageRoute) => void;
  onOpenCommission: () => void;
  onOpenProject: (project: PortfolioProject) => void;
}

type AccountTab = 'orders' | 'commissions' | 'saved';

export function AccountView({
  currency,
  orders,
  commissions,
  bookmarkedIds,
  aiWaitlistEmail,
  onNavigate,
  onOpenCommission,
  onOpenProject,
}: AccountViewProps) {
  const [tab, setTab] = useState<AccountTab>('orders');
  const savedProjects = PORTFOLIO_PROJECTS.filter((p) => bookmarkedIds.includes(p.id));

  return (
    <div className="flex-1">
      <section className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wider">
                Unified Account
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
                Your library &amp; requests
              </h1>
              {aiWaitlistEmail && (
                <p className="font-mono text-label-sm text-world-ai">
                  AI Release Waitlist: {aiWaitlistEmail}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenCommission}
              className="self-start md:self-auto px-gutter-lg py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
            >
              New commission brief
            </button>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant self-start"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'orders'}
              onClick={() => setTab('orders')}
              className={`px-4 py-2 rounded-md font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                tab === 'orders'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              Orders &amp; Downloads ({orders.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'commissions'}
              onClick={() => setTab('commissions')}
              className={`px-4 py-2 rounded-md font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                tab === 'commissions'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              Commissions ({commissions.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'saved'}
              onClick={() => setTab('saved')}
              className={`px-4 py-2 rounded-md font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                tab === 'saved'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              Saved Works ({savedProjects.length})
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-page-margin py-section">
        {tab === 'orders' && (
          <div className="flex flex-col gap-gutter-md">
            {orders.length === 0 ? (
              <div className="p-gutter-xl text-center rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col items-center gap-gutter-md">
                <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  No orders yet
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
                  Digital assets, courses, and physical prints ordered through the shared cart
                  appear here.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'shop' })}
                  className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
                >
                  Browse shop
                </button>
              </div>
            ) : (
              orders.map((order) => (
                <article
                  key={order.id}
                  className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-gutter-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-sm">
                    <span className="font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      Order {order.id} · {order.createdAt} · {order.status}
                    </span>
                    <span className="font-mono text-label-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {formatMoney(
                        order.subtotalBdt + order.shippingBdt,
                        order.subtotalUsd + order.shippingUsd,
                        currency
                      )}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-gutter-md text-body-md"
                      >
                        <span className="text-light-on-surface dark:text-dark-on-surface">
                          {item.title} × {item.quantity}{' '}
                          <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            ({item.format})
                          </span>
                        </span>
                        <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                          {formatMoney(
                            item.priceBdt * item.quantity,
                            item.priceUsd * item.quantity,
                            currency
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <BkashLogo size="sm" />
                      <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {BKASH_NUMBER}
                        {order.bkashTrxId ? ` · TrxID: ${order.bkashTrxId}` : ''}
                      </span>
                    </div>
                    <WhatsAppActionLink
                      message={`Hello UDKUMVO, confirming Order ${order.id} (${formatMoney(
                        order.subtotalBdt + order.shippingBdt,
                        order.subtotalUsd + order.shippingUsd,
                        currency
                      )})${
                        order.bkashTrxId ? ` — bKash TrxID: ${order.bkashTrxId}` : ''
                      }. Please send my files.`}
                      label="Send proof / get files on WhatsApp"
                    />
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {tab === 'commissions' && (
          <div className="flex flex-col gap-gutter-md">
            {commissions.length === 0 ? (
              <div className="p-gutter-xl text-center rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col items-center gap-gutter-md">
                <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  No commission requests yet
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
                  Submit a brief for Graphics, Studio, 3D, or Art and track its review status here.
                </p>
                <button
                  type="button"
                  onClick={onOpenCommission}
                  className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
                >
                  Start request
                </button>
              </div>
            ) : (
              commissions.map((req) => (
                <article
                  key={req.id}
                  className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-gutter-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary">
                      {req.discipline} · {req.budgetLabel} · {req.timeline}
                    </span>
                    <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {req.status} · {req.createdAt}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {req.name}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {req.brief}
                  </p>
                  <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Contact: {req.email}
                    {req.referenceUrl ? ` · Ref: ${req.referenceUrl}` : ''}
                  </p>
                </article>
              ))
            )}
          </div>
        )}

        {tab === 'saved' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {savedProjects.length === 0 ? (
              <div className="md:col-span-2 lg:col-span-3 p-gutter-xl text-center rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
                <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  No saved works yet
                </p>
                <p className="mt-2 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Explore any world portal and bookmark projects to collect them here.
                </p>
              </div>
            ) : (
              savedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="text-left p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors flex flex-col gap-gutter-xs"
                >
                  <span className="font-mono text-label-sm" style={{ color: project.accentHex }}>
                    {project.code} · {project.year}
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {project.subtitle}
                  </p>
                </button>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
}
