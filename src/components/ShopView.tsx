import { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { formatMoney, SHOP_ITEMS } from '../data/catalog';
import { Currency, ShopCategory, ShopItem } from '../types';
import { EditorialPlate, ResilientImage } from './MediaPlate';

interface ShopViewProps {
  currency: Currency;
  cartItemIds: string[];
  onAddToCart: (item: ShopItem) => void;
}

const CATEGORIES: ('All' | ShopCategory)[] = ['All', 'Prints', 'Assets', '3D Models', 'Merch'];

export function ShopView({ currency, cartItemIds, onAddToCart }: ShopViewProps) {
  const [category, setCategory] = useState<'All' | ShopCategory>('All');
  const [formatFilter, setFormatFilter] = useState<'All' | 'Physical' | 'Digital'>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOP_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (formatFilter !== 'All' && item.format !== formatFilter) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, formatFilter, query]);

  return (
    <div className="flex-1">
      <section className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wider">
                Unified Storefront
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
                Prints, assets &amp; editions
              </h1>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
              Digital downloads serve globally. Physical prints and canvas editions ship within
              Bangladesh.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md pt-gutter-sm">
            {/* Category Segmented Tabs */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
              role="tablist"
              aria-label="Filter shop by category"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-md font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                    category === cat
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <div className="inline-flex items-center p-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                {(['All', 'Digital', 'Physical'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormatFilter(fmt)}
                    className={`px-3 py-1.5 rounded-md font-mono text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                      formatFilter === fmt
                        ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-highest text-light-on-surface dark:text-dark-on-surface'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search catalog..."
                  aria-label="Search shop catalog"
                  className="pl-9 pr-4 py-2 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary w-56"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-page-margin py-section">
        {filtered.length === 0 ? (
          <div className="py-section text-center flex flex-col items-center gap-gutter-md rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
            <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              No matching items found
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setFormatFilter('All');
                setQuery('');
              }}
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filtered.map((item) => {
              const inCart = cartItemIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="h-full flex flex-col justify-between overflow-hidden rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
                >
                  <div className="aspect-video w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        accentHex={item.accentHex}
                      />
                    ) : (
                      <EditorialPlate
                        label={item.plateCode}
                        subtitle={item.category}
                        accentHex={item.accentHex}
                      />
                    )}
                  </div>

                  <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {item.category} · {item.format} · {item.plateCode}
                      </span>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        {item.title}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {item.description}
                      </p>
                      <p className="font-mono text-label-sm text-light-on-surface-variant/80 dark:text-dark-on-surface-variant/80 pt-gutter-xs">
                        {item.specs}
                      </p>
                    </div>

                    <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                      <div className="flex flex-col">
                        <span className="font-mono text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                          {formatMoney(item.priceBdt, item.priceUsd, currency)}
                        </span>
                        <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {item.format === 'Digital' ? 'Global download' : 'Ships within BD'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 ${
                          inCart
                            ? 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest text-light-on-surface dark:text-dark-on-surface'
                            : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        }`}
                      >
                        {inCart && <Check className="w-4 h-4" aria-hidden="true" />}
                        <span>{inCart ? 'Add another' : 'Add to cart'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
