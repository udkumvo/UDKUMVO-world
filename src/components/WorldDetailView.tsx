import { ArrowLeft, Bookmark, BookmarkCheck, Instagram, Play, ShoppingBag } from 'lucide-react';
import { formatMoney, PORTFOLIO_PROJECTS, SHOP_ITEMS, WORLDS } from '../data/catalog';
import { Currency, PageRoute, PortfolioProject, ShopItem, WorldId } from '../types';
import { EditorialPlate, ResilientImage } from './MediaPlate';

interface WorldDetailViewProps {
  worldId: Exclude<WorldId, 'ai'>;
  currency: Currency;
  bookmarkedIds: string[];
  onToggleBookmark: (projectId: string) => void;
  onNavigate: (route: PageRoute, scrollToId?: string) => void;
  onOpenProject: (project: PortfolioProject) => void;
  onAddToCart: (item: ShopItem) => void;
  onOpenShowreel: () => void;
  onOpenCommission: (defaultDiscipline?: 'Graphics' | 'Studio' | '3D' | 'Art') => void;
}

export function WorldDetailView({
  worldId,
  currency,
  bookmarkedIds,
  onToggleBookmark,
  onNavigate,
  onOpenProject,
  onAddToCart,
  onOpenShowreel,
  onOpenCommission,
}: WorldDetailViewProps) {
  const world = WORLDS.find((w) => w.id === worldId) ?? WORLDS[0];
  const worldProjects = PORTFOLIO_PROJECTS.filter((p) => p.worldId === worldId);
  const worldItems = SHOP_ITEMS.filter((item) => item.worldId === worldId);

  const commissionDiscipline: 'Graphics' | 'Studio' | '3D' | 'Art' =
    worldId === 'graphics' || worldId === 'studio' || worldId === '3d' || worldId === 'art'
      ? worldId === '3d'
        ? '3D'
        : ((worldId.charAt(0).toUpperCase() + worldId.slice(1)) as 'Graphics' | 'Studio' | 'Art')
      : 'Studio';

  return (
    <div className="flex-1">
      {/* World Hero */}
      <section className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' }, 'worlds')}
            className="self-start inline-flex items-center gap-gutter-sm font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All worlds</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <span
                  className="font-mono text-label-sm tracking-wider"
                  style={{ color: world.accentHex }}
                >
                  {world.label}
                  {world.leadTime ? ` · ${world.leadTime}` : ''}
                </span>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  {world.title}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                  {world.longDescription}
                </p>
                <div className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant pt-gutter-xs">
                  {world.disciplines.join(' · ')}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                {world.id === 'cinema' ? (
                  <button
                    type="button"
                    onClick={onOpenShowreel}
                    className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full font-label text-label-lg text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: world.accentHex }}
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Watch showreel</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenCommission(commissionDiscipline)}
                    className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full font-label text-label-lg text-dark-surface whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: world.accentHex }}
                  >
                    <span>Commission {world.label}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'shop' })}
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Explore shop</span>
                </button>

                {world.instagramUrl && world.instagramHandle && (
                  <a
                    href={world.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-mono text-label-sm whitespace-nowrap shrink-0 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
                  >
                    <Instagram className="w-4 h-4" style={{ color: world.accentHex }} aria-hidden="true" />
                    <span>{world.instagramHandle}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 aspect-video lg:aspect-auto lg:min-h-[300px] rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant">
              {world.previewImage ? (
                <ResilientImage
                  src={world.previewImage}
                  alt={world.previewAlt || world.title}
                  className="w-full h-full object-cover"
                  accentHex={world.accentHex}
                  loading="eager"
                />
              ) : (
                <EditorialPlate
                  label={world.title}
                  subtitle={world.disciplines.slice(0, 2).join(' & ')}
                  accentHex={world.accentHex}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section className="max-w-7xl mx-auto px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wider">
              Archive
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
              Selected works
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {worldProjects.map((project) => {
            const isSaved = bookmarkedIds.includes(project.id);
            return (
              <article
                key={project.id}
                className="h-full flex flex-col justify-between overflow-hidden rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
              >
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="aspect-video w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant text-left hover:opacity-95 transition-opacity"
                >
                  {project.image ? (
                    <ResilientImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      accentHex={project.accentHex}
                    />
                  ) : (
                    <EditorialPlate
                      label={project.code}
                      subtitle={project.client}
                      accentHex={project.accentHex}
                    />
                  )}
                </button>
                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {project.code} · {project.year}
                    </span>
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {project.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {project.summary}
                    </p>
                  </div>
                  <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      View case study
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(project.id)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Save work'}
                      className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                      <span>{isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Editions & Assets from this World */}
      {worldItems.length > 0 && (
        <section className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
          <div className="max-w-7xl mx-auto px-page-margin py-section">
            <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wider">
                Available in Shop
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
                Editions from {world.label}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {worldItems.map((item) => (
                <article
                  key={item.id}
                  className="h-full flex flex-col justify-between p-gutter-lg rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.category} · {item.format}
                    </span>
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                    <span className="font-mono text-label-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {formatMoney(item.priceBdt, item.priceUsd, currency)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="px-gutter-md py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
                    >
                      Add to cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
