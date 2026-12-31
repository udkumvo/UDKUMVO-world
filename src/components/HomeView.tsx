import { FormEvent, useState } from 'react';
import { ArrowRight, Check, Instagram, Play } from 'lucide-react';
import { ASSETS, formatMoney, PORTFOLIO_PROJECTS, SHOP_ITEMS, WORLDS } from '../data/catalog';
import { Currency, PageRoute, PortfolioProject, ShopItem, WorldId } from '../types';
import { EditorialPlate, ResilientImage } from './MediaPlate';
import { BkashLogo, CopyPaymentNumberButton, WhatsAppActionLink } from './PaymentInfo';

interface HomeViewProps {
  currency: Currency;
  aiWaitlistEmail: string | null;
  onNavigate: (route: PageRoute, scrollToId?: string) => void;
  onOpenShowreel: () => void;
  onOpenCommission: (defaultDiscipline?: 'Graphics' | 'Studio' | '3D' | 'Art') => void;
  onOpenProject: (project: PortfolioProject) => void;
  onAddToCart: (item: ShopItem) => void;
  onJoinWaitlist: (email: string) => void;
}

export function HomeView({
  currency,
  aiWaitlistEmail,
  onNavigate,
  onOpenShowreel,
  onOpenCommission,
  onOpenProject,
  onAddToCart,
  onJoinWaitlist,
}: HomeViewProps) {
  const [waitlistInput, setWaitlistInput] = useState('');
  const [showWaitlistForm, setShowWaitlistForm] = useState(false);

  const featuredProject = PORTFOLIO_PROJECTS[0];
  const featuredStoreItem = SHOP_ITEMS[0];

  const handleWorldClick = (worldId: WorldId) => {
    if (worldId === 'ai') return;
    if (worldId === 'comics') {
      onNavigate({ view: 'comics' });
      return;
    }
    onNavigate({ view: 'world', worldId });
  };

  const handleWaitlistSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = waitlistInput.trim();
    if (!cleaned || !cleaned.includes('@')) return;
    onJoinWaitlist(cleaned);
    setWaitlistInput('');
    setShowWaitlistForm(false);
  };

  return (
    <div id="top" className="flex-1">
      {/* Full-Screen Showreel Hero */}
      <section className="relative overflow-hidden bg-[#101116] border-b border-dark-outline-variant">
        <div className="relative min-h-[560px] lg:min-h-[680px] flex items-end">
          <div className="absolute inset-0 pointer-events-none flex justify-end items-center overflow-hidden">
            <div className="relative h-full w-full md:w-[68%] lg:w-[58%] flex items-center justify-center md:justify-end">
              <ResilientImage
                src={ASSETS.heroBackdrop}
                alt="UDKUMVO emblem on dark cinematic studio backdrop"
                className="h-full w-auto max-w-none md:max-w-full object-contain object-center md:object-right opacity-90"
                loading="eager"
                accentHex="#B7C4FF"
              />
              {/* Seamless edge blend into #101116 dark canvas */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#101116] via-[#101116]/35 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101116] via-transparent to-[#101116]/70" />
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#101116] via-[#101116]/85 md:via-[#101116]/45 to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-7xl w-full mx-auto px-page-margin py-section">
            <div className="max-w-2xl flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-block w-2 h-2 rounded-full bg-dark-primary shrink-0" aria-hidden="true" />
                <span className="font-mono text-label-sm text-dark-on-surface-variant uppercase tracking-wider">
                  Showreel 2026 · Placeholder Poster
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                Seven creative worlds,
                <br className="hidden sm:inline" /> one independent house.
              </h1>

              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                Portfolio, prints, downloadable assets, original comics, courses, and client
                commissions — built for buyers in Bangladesh and abroad.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={onOpenShowreel}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary active:scale-[0.98]"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Watch showreel</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('worlds')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                >
                  <span>Enter the worlds</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seven World Portals */}
      <section id="worlds" className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wider">
              The Seven Portals
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              Choose a world
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
            Each discipline has its own space and accent while sharing one account and one cart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {WORLDS.filter((w) => !w.comingSoon).map((world) => {
            if (world.hasPreviewImage && world.previewImage) {
              return (
                <article
                  key={world.id}
                  className="group h-full flex flex-col justify-between overflow-hidden rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant transition-transform duration-portal-reveal ease-portal-reveal hover:-translate-y-1 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                >
                  <button
                    type="button"
                    onClick={() => handleWorldClick(world.id)}
                    className="text-left flex-1 flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-light-surface-container-high dark:bg-dark-surface-container-high">
                      <ResilientImage
                        src={world.previewImage}
                        alt={world.previewAlt || world.title}
                        className="w-full h-full object-cover transition-transform duration-portal-reveal ease-portal-reveal group-hover:scale-[1.03]"
                        accentHex={world.accentHex}
                      />
                    </div>
                    <div className="p-gutter-lg pb-gutter-md w-full flex-1 flex flex-col justify-between gap-gutter-md">
                      <div className="flex items-center justify-between gap-gutter-md w-full">
                        <span
                          className="font-mono text-label-sm tracking-wider"
                          style={{ color: world.accentHex }}
                        >
                          {world.label}
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-state-change group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                          {world.title}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                          {world.description}
                        </p>
                      </div>
                    </div>
                  </button>
                  {world.instagramUrl && world.instagramHandle && (
                    <div className="px-gutter-lg pb-gutter-md pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between">
                      <a
                        href={world.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
                      >
                        <Instagram className="w-3.5 h-3.5" style={{ color: world.accentHex }} aria-hidden="true" />
                        <span>{world.instagramHandle}</span>
                      </a>
                    </div>
                  )}
                </article>
              );
            }

            return (
              <article
                key={world.id}
                className="group h-full flex flex-col justify-between rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant transition-transform duration-portal-reveal ease-portal-reveal hover:-translate-y-1 hover:bg-light-surface-container dark:hover:bg-dark-surface-container overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => handleWorldClick(world.id)}
                  className="text-left flex-1 flex flex-col justify-between p-gutter-lg pb-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
                >
                  <div className="flex items-center justify-between gap-gutter-md mb-gutter-xl w-full">
                    <span
                      className="font-mono text-label-sm tracking-wider"
                      style={{ color: world.accentHex }}
                    >
                      {world.label}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-state-change group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                      {world.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {world.description}
                    </p>
                  </div>
                </button>
                {world.instagramUrl && world.instagramHandle && (
                  <div className="px-gutter-lg pb-gutter-md pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between">
                    <a
                      href={world.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
                    >
                      <Instagram className="w-3.5 h-3.5" style={{ color: world.accentHex }} aria-hidden="true" />
                      <span>{world.instagramHandle}</span>
                    </a>
                  </div>
                )}
              </article>
            );
          })}

          {/* World 7: AI (Coming soon) */}
          <div className="md:col-span-2 lg:col-span-3 flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <span className="font-mono text-label-sm text-world-ai tracking-wider">AI</span>
                <a
                  href="https://www.instagram.com/udkumvo.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-world-ai transition-colors whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-3.5 h-3.5 text-world-ai" aria-hidden="true" />
                  <span>@udkumvo.ai</span>
                </a>
              </div>
              <h3 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                UDKUMVO AI
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                AI experiments, workflows, and tutorials — opening in a future release.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              {aiWaitlistEmail ? (
                <div className="inline-flex items-center gap-gutter-xs font-mono text-label-sm text-world-ai">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Waitlist saved · {aiWaitlistEmail}</span>
                </div>
              ) : showWaitlistForm ? (
                <form onSubmit={handleWaitlistSubmit} className="flex items-center gap-gutter-sm">
                  <input
                    type="email"
                    required
                    value={waitlistInput}
                    onChange={(e) => setWaitlistInput(e.target.value)}
                    placeholder="you@domain.com"
                    aria-label="Email for UDKUMVO AI launch notice"
                    className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-world-ai w-52"
                  />
                  <button
                    type="submit"
                    className="px-gutter-md py-gutter-sm rounded-full bg-world-ai text-white font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
                  >
                    Join
                  </button>
                </form>
              ) : (
                <>
                  <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Coming soon
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowWaitlistForm(true)}
                    className="px-gutter-md py-gutter-sm rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
                  >
                    Notify me
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Slots & Commissions */}
      <section
        id="commissions"
        className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest"
      >
        <div className="max-w-7xl mx-auto px-page-margin py-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wider">
                Portfolio &amp; Services
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
                Featured slots &amp; commissions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'shop' })}
              className="font-mono text-label-sm text-light-primary dark:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Browse full catalog →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {/* Card 1: Portfolio slot */}
            <article className="h-full flex flex-col justify-between overflow-hidden rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => onOpenProject(featuredProject)}
                className="aspect-video w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant text-left hover:opacity-95 transition-opacity"
              >
                <EditorialPlate
                  label="PROJECT 01"
                  subtitle="Case study archive slot"
                  accentHex="#E5B95C"
                />
              </button>
              <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {featuredProject.title}
                    </h3>
                    <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {featuredProject.subtitle}
                    </p>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    Publish real case studies, stills, and credits from the Admin panel.
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                  <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Studio Archive
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(featuredProject)}
                    className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Inspect slot
                  </button>
                </div>
              </div>
            </article>

            {/* Card 2: Print or asset slot */}
            <article className="h-full flex flex-col justify-between overflow-hidden rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'shop' })}
                className="aspect-video w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant text-left hover:opacity-95 transition-opacity"
              >
                <EditorialPlate
                  label="STORE ITEM"
                  subtitle="Archival print & digital edition"
                  accentHex="#E86A58"
                />
              </button>
              <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {featuredStoreItem.title}
                    </h3>
                    <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      Sample price ·{' '}
                      {formatMoney(
                        featuredStoreItem.priceBdt,
                        featuredStoreItem.priceUsd,
                        currency
                      )}
                    </p>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {featuredStoreItem.description}
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                  <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {featuredStoreItem.format}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(featuredStoreItem)}
                    className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>

            {/* Card 3: Client commissions */}
            <article className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    Client commissions
                  </h3>
                  <p className="font-mono text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
                    Starting range · {currency === 'BDT' ? '৳15,000+' : '$150+'}
                  </p>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Available across Graphics, Studio, and 3D. Submit a brief with reference files and
                  track status in your account.
                </p>
              </div>
              <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  BD &amp; International
                </span>
                <button
                  type="button"
                  onClick={() => onOpenCommission('Studio')}
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-state-change hover:opacity-90"
                >
                  <span>Start request</span>
                </button>
              </div>
            </article>
          </div>

          {/* bKash Payment & WhatsApp Contact Strip */}
          <div className="mt-gutter-lg p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <BkashLogo size="md" />
              <CopyPaymentNumberButton />
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Same number on WhatsApp for contact, orders &amp; receiving files after payment.
              </span>
            </div>
            <WhatsAppActionLink
              message="Hello UDKUMVO, I'd like to ask about an order / bKash payment."
              label="Chat on WhatsApp"
              variant="button"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
