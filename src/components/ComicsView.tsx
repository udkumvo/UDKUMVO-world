import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, Maximize2, Minimize2, ShoppingBag } from 'lucide-react';
import { COMIC_SERIES, formatMoney, SHOP_ITEMS } from '../data/catalog';
import { Currency, ShopItem } from '../types';
import { ResilientImage } from './MediaPlate';

interface ComicsViewProps {
  currency: Currency;
  onAddToCart: (item: ShopItem) => void;
}

export function ComicsView({ currency, onAddToCart }: ComicsViewProps) {
  const series = COMIC_SERIES[0];
  const [pageIndex, setPageIndex] = useState(0);
  const [fitWide, setFitWide] = useState(true);

  const currentPage = series.pages[pageIndex];
  const shopEdition = SHOP_ITEMS.find((i) => i.id === 'shop-comics-issue1');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setPageIndex((i) => Math.min(series.pages.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setPageIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [series.pages.length]);

  return (
    <div className="flex-1">
      <section className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-page-margin py-section flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-label-sm text-world-comics tracking-wider">
              UDKUMVO Comics · {series.genre} · {series.status}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
              {series.title}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {series.synopsis}
            </p>
          </div>

          {shopEdition && (
            <button
              type="button"
              onClick={() => onAddToCart(shopEdition)}
              className="self-start lg:self-auto inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-world-comics text-dark-surface font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>
                Buy full PDF · {formatMoney(series.priceBdt, series.priceUsd, currency)}
              </span>
            </button>
          )}
        </div>
      </section>

      {/* Page-by-Page Reader */}
      <section className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
        {/* Reader Controls */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {currentPage.panelTitle}
            </span>
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {series.chapterLabel} · Page {pageIndex + 1} of {series.pages.length}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setFitWide((v) => !v)}
              className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0"
            >
              {fitWide ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Compact</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Wide</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setPageIndex((i) => Math.max(0, i - 1))}
              disabled={pageIndex === 0}
              aria-label="Previous comic page"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface disabled:opacity-40 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPageIndex((i) => Math.min(series.pages.length - 1, i + 1))}
              disabled={pageIndex === series.pages.length - 1}
              aria-label="Next comic page"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface disabled:opacity-40 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Comic Canvas */}
        <div className={`mx-auto w-full transition-all duration-state-change ${fitWide ? 'max-w-5xl' : 'max-w-2xl'}`}>
          <div className="rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container-lowest">
            {currentPage.isPreview ? (
              <div className="relative">
                {currentPage.image ? (
                  <div className="aspect-video w-full overflow-hidden">
                    <ResilientImage
                      src={currentPage.image}
                      alt={currentPage.panelTitle}
                      className="w-full h-full object-cover"
                      accentHex={currentPage.accentTint}
                    />
                  </div>
                ) : (
                  <div className="aspect-video w-full relative overflow-hidden flex flex-col items-center justify-center p-gutter-xl text-center bg-dark-surface-container-lowest">
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        background: `radial-gradient(circle at 50% 40%, ${currentPage.accentTint} 0%, transparent 65%)`,
                      }}
                    />
                    <div className="relative max-w-lg border border-dark-outline-variant/60 p-gutter-lg rounded-sm bg-dark-surface/70">
                      <span
                        className="font-mono text-label-sm tracking-wider"
                        style={{ color: currentPage.accentTint }}
                      >
                        {currentPage.caption}
                      </span>
                      <h3 className="mt-2 font-headline text-headline-lg text-dark-on-surface">
                        {currentPage.panelTitle}
                      </h3>
                      <p className="mt-3 font-body text-body-md text-dark-on-surface-variant italic">
                        Ink storyboard preview panel
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-gutter-lg bg-dark-surface-container border-t border-dark-outline-variant">
                  <p className="font-body text-body-lg text-dark-on-surface text-pretty max-w-3xl">
                    “{currentPage.narration}”
                  </p>
                  <p className="mt-2 font-mono text-label-sm text-dark-on-surface-variant">
                    {currentPage.caption}
                  </p>
                </div>
              </div>
            ) : (
              <div className="aspect-video w-full flex flex-col items-center justify-center gap-gutter-md p-gutter-xl text-center bg-dark-surface-container-lowest">
                <Lock className="w-8 h-8 text-world-comics" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs max-w-md">
                  <h3 className="font-headline text-headline-lg text-dark-on-surface">
                    {currentPage.panelTitle}
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {currentPage.narration}
                  </p>
                </div>
                {shopEdition && (
                  <button
                    type="button"
                    onClick={() => onAddToCart(shopEdition)}
                    className="px-gutter-lg py-gutter-sm rounded-full bg-world-comics text-dark-surface font-label text-label-lg hover:opacity-90 transition-opacity"
                  >
                    Unlock full issue ({formatMoney(series.priceBdt, series.priceUsd, currency)})
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Page Scrubber */}
          <div className="mt-gutter-lg flex flex-wrap items-center justify-center gap-gutter-sm">
            {series.pages.map((p, idx) => (
              <button
                key={p.pageNumber}
                type="button"
                onClick={() => setPageIndex(idx)}
                className={`px-gutter-md py-gutter-xs rounded-full font-mono text-label-sm tabular-nums transition-colors ${
                  idx === pageIndex
                    ? 'bg-world-comics text-dark-surface font-medium'
                    : 'border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {p.isPreview ? `Page ${p.pageNumber}` : `Page ${p.pageNumber} · Locked`}
              </button>
            ))}
          </div>
          <p className="mt-gutter-sm text-center font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Use Left / Right arrow keys to turn pages
          </p>
        </div>
      </section>
    </div>
  );
}
