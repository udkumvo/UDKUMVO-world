import { FormEvent, useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, Pause, Play, X } from 'lucide-react';
import { INFO_MODAL_CONTENT, SHOWREEL_CHAPTERS } from '../data/catalog';
import { CommissionRequest, Currency, InfoModalKey, PortfolioProject } from '../types';
import { EditorialPlate, ResilientImage } from './MediaPlate';
import { BkashLogo, CopyPaymentNumberButton, WhatsAppActionLink } from './PaymentInfo';

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const chapter = SHOWREEL_CHAPTERS[chapterIdx];

  useEffect(() => {
    if (!open || !playing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapterIdx((idx) => (idx + 1) % SHOWREEL_CHAPTERS.length);
          return 0;
        }
        return prev + 2;
      });
    }, 140);
    return () => window.clearInterval(timer);
  }, [open, playing]);

  useEffect(() => {
    if (open) {
      setProgress(0);
      setPlaying(true);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-dark-surface/90 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="showreel-title"
        className="relative z-10 w-full max-w-4xl rounded-md bg-dark-surface-container border border-dark-outline-variant overflow-hidden animate-modal-enter"
      >
        <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-dark-outline-variant">
          <div className="flex flex-col">
            <h2 id="showreel-title" className="font-headline text-headline-md text-dark-on-surface">
              UDKUMVO Cinema — Showreel 2026
            </h2>
            <span className="font-mono text-label-sm text-dark-on-surface-variant">
              Interactive chapter preview · {chapter.world}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close showreel"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:bg-dark-surface-container-high transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="relative aspect-video w-full bg-dark-surface-container-lowest overflow-hidden">
          <ResilientImage
            src={chapter.image}
            alt={chapter.title}
            className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out ${
              playing ? 'scale-105' : 'scale-100'
            }`}
            accentHex={chapter.accentHex}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/20 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-end justify-between gap-gutter-md">
              <div className="max-w-xl">
                <span
                  className="font-mono text-label-sm tracking-wider"
                  style={{ color: chapter.accentHex }}
                >
                  {chapter.time} · {chapter.world}
                </span>
                <h3 className="font-headline text-headline-lg text-dark-on-surface">
                  {chapter.title}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {chapter.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause preview' : 'Play preview'}
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-dark-primary text-dark-on-primary shrink-0 hover:opacity-90 transition-opacity"
              >
                {playing ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>
            </div>

            <div className="w-full h-1 rounded-full bg-dark-outline-variant/50 overflow-hidden">
              <div
                className="h-full transition-all duration-150"
                style={{ width: `${progress}%`, backgroundColor: chapter.accentHex }}
              />
            </div>
          </div>
        </div>

        <div className="p-gutter-md bg-dark-surface-container-low border-t border-dark-outline-variant grid grid-cols-2 sm:grid-cols-5 gap-gutter-xs">
          {SHOWREEL_CHAPTERS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setChapterIdx(idx);
                setProgress(0);
              }}
              className={`text-left px-gutter-sm py-gutter-xs rounded-sm transition-colors ${
                idx === chapterIdx
                  ? 'bg-dark-surface-container-highest text-dark-on-surface'
                  : 'text-dark-on-surface-variant hover:bg-dark-surface-container'
              }`}
            >
              <div className="font-mono text-[11px] tabular-nums" style={{ color: c.accentHex }}>
                {c.time}
              </div>
              <div className="font-body text-label-sm truncate">{c.world.replace('UDKUMVO ', '')}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface CommissionModalProps {
  open: boolean;
  currency: Currency;
  defaultDiscipline: 'Graphics' | 'Studio' | '3D' | 'Art';
  onClose: () => void;
  onSubmit: (request: Omit<CommissionRequest, 'id' | 'createdAt' | 'status'>) => void;
}

export function CommissionModal({
  open,
  currency,
  defaultDiscipline,
  onClose,
  onSubmit,
}: CommissionModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState<'Graphics' | 'Studio' | '3D' | 'Art'>(
    defaultDiscipline
  );
  const [budgetIdx, setBudgetIdx] = useState(0);
  const [timeline, setTimeline] = useState('3–5 weeks');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [brief, setBrief] = useState('');

  useEffect(() => {
    setDiscipline(defaultDiscipline);
  }, [defaultDiscipline, open]);

  if (!open) return null;

  const budgetOptions =
    currency === 'BDT'
      ? ['৳15,000 – ৳35,000', '৳35,000 – ৳75,000', '৳75,000+']
      : ['$150 – $350', '$350 – $750', '$750+'];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) return;
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      discipline,
      budgetLabel: budgetOptions[budgetIdx] ?? budgetOptions[0],
      timeline,
      brief: brief.trim(),
      referenceUrl: referenceUrl.trim() || undefined,
    });
    setName('');
    setEmail('');
    setReferenceUrl('');
    setBrief('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-dark-surface/80 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="commission-title"
        className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant animate-modal-enter"
      >
        <header className="sticky top-0 bg-light-surface dark:bg-dark-surface px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div>
            <h2
              id="commission-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              Start a commission brief
            </h2>
            <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              BD &amp; International · Saved to your Account
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close commission form"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Your name or studio
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Arafat Hossain"
                className="px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Discipline
              </span>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value as typeof discipline)}
                className="px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
              >
                <option value="Graphics">Graphics</option>
                <option value="Studio">Studio Direction</option>
                <option value="3D">3D &amp; Spatial</option>
                <option value="Art">Fine Art Commission</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Estimated budget ({currency})
              </span>
              <select
                value={budgetIdx}
                onChange={(e) => setBudgetIdx(Number(e.target.value))}
                className="px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums"
              >
                {budgetOptions.map((opt, idx) => (
                  <option key={opt} value={idx}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Target timeline
              </span>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
              >
                <option value="1–2 weeks">1–2 weeks</option>
                <option value="3–5 weeks">3–5 weeks</option>
                <option value="Flexible">Flexible</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Reference link (optional)
              </span>
              <input
                type="url"
                value={referenceUrl}
                onChange={(e) => setReferenceUrl(e.target.value)}
                placeholder="https://..."
                className="px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Project brief &amp; deliverables
            </span>
            <textarea
              required
              rows={4}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Describe the mood, formats, and goals..."
              className="px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface resize-y"
            />
          </label>

          <div className="pt-gutter-sm flex items-center justify-end gap-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-gutter-sm rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Submit brief
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onStartCommission: () => void;
}

export function ProjectDetailModal({
  project,
  isSaved,
  onToggleSave,
  onClose,
  onStartCommission,
}: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-dark-surface/85 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant animate-modal-enter"
      >
        <div className="aspect-video w-full overflow-hidden relative border-b border-light-outline-variant dark:border-dark-outline-variant">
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
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface/85 text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-label-sm tracking-wider" style={{ color: project.accentHex }}>
              {project.code} · {project.year} · {project.role}
            </span>
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Client: {project.client}
            </span>
          </div>

          <h2 className="font-headline text-display-md-mobile text-light-on-surface dark:text-dark-on-surface">
            {project.title}
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {project.summary}
          </p>

          <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Deliverables: {project.deliverables.join(' · ')}
            </span>
          </div>

          <div className="pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <button
              type="button"
              onClick={() => onToggleSave(project.id)}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
            >
              {isSaved ? (
                <BookmarkCheck className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
              <span>{isSaved ? 'Saved to Account' : 'Save work'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onStartCommission();
              }}
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
            >
              Commission similar work
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfoModalProps {
  infoKey: InfoModalKey | null;
  onClose: () => void;
}

export function InfoModal({ infoKey, onClose }: InfoModalProps) {
  if (!infoKey) return null;
  const content = INFO_MODAL_CONTENT[infoKey];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-dark-surface/80 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant animate-modal-enter"
      >
        <header className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {content.title}
            </h2>
            <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {content.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface"
          >
            <X className="w-4 h-4" />
          </button>
        </header>
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          {content.paragraphs.map((text, idx) => (
            <p
              key={idx}
              className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed"
            >
              {text}
            </p>
          ))}
          {(infoKey === 'contact' || infoKey === 'refunds') && (
            <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <BkashLogo size="sm" />
                <CopyPaymentNumberButton />
              </div>
              <WhatsAppActionLink
                message="Hello UDKUMVO, reaching out regarding an order or inquiry."
                label="Message on WhatsApp"
                variant="button"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
