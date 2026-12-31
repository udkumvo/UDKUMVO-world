import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { COURSES, formatMoney } from '../data/catalog';
import { CourseItem, Currency } from '../types';

interface CoursesViewProps {
  currency: Currency;
  enrolledCourseIds: string[];
  onAddCourseToCart: (course: CourseItem) => void;
}

export function CoursesView({ currency, enrolledCourseIds, onAddCourseToCart }: CoursesViewProps) {
  const [expandedId, setExpandedId] = useState<string | null>(COURSES[0].id);

  return (
    <div className="flex-1">
      <section className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wider">
            Education &amp; Workshops
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
            Courses from the house
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl text-pretty pt-gutter-xs">
            Self-paced studio workshops teaching lighting, typography, and nocturnal ink
            storytelling. Enroll once for lifetime access across devices.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
        {COURSES.map((course) => {
          const isExpanded = expandedId === course.id;
          const isEnrolled = enrolledCourseIds.includes(course.id);

          return (
            <article
              key={course.id}
              className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
            >
              <div className="p-gutter-lg lg:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs max-w-2xl">
                  <span
                    className="font-mono text-label-sm tracking-wider"
                    style={{ color: course.accentHex }}
                  >
                    {course.instructor} · {course.level} · {course.duration} ·{' '}
                    {course.lessonsCount} lessons
                  </span>
                  <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                    {course.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {course.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
                  <span className="font-mono text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {formatMoney(course.priceBdt, course.priceUsd, currency)}
                  </span>

                  {isEnrolled ? (
                    <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Enrolled</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddCourseToCart(course)}
                      className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
                    >
                      Enroll via cart
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : course.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 px-gutter-md py-gutter-sm rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Syllabus</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-gutter-lg lg:px-gutter-xl py-gutter-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
                    {course.syllabus.map((module) => (
                      <div
                        key={module.title}
                        className="flex items-center justify-between gap-gutter-md py-gutter-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60"
                      >
                        <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                          {module.title}
                        </span>
                        <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                          {module.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}
