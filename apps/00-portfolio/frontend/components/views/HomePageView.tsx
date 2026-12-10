import Link from "next/link";
import { ArrowDown, Award, Code2, ExternalLink, Layers, Users } from "lucide-react";
import { getLocalizedPath, type Locale } from "@/lib/i18n";
import { AI103_EXAM_URL, getPersonalContent } from "@/lib/personal-content";
import { ContactCard } from "@/components/ContactCard";
import { AIArchitectureHero } from "@/components/editorial/AIArchitectureHero";
import { EditorialTicker } from "@/components/editorial/EditorialTicker";
import { SelectedWork } from "@/components/editorial/SelectedWork";

const skillIcons = [Code2, Layers, Users];

export function HomePageView({ locale = "en" }: { locale?: Locale }) {
  const text = getPersonalContent(locale);

  return (
    <div className="space-y-12 sm:space-y-16 py-2">
      {/* Editorial Metadata Bar */}
      <div className="flex items-center justify-between border-b border-border pb-3 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-text-muted">
        <span>PORTFOLIO // 2026</span>
        <span>{text.location}</span>
      </div>

      {/* Hero Section */}
      <section className="space-y-8 sm:space-y-10 pt-2 pb-6">
        {/* Editorial Presentation, Skills & CTAs */}
        <div className="max-w-3xl space-y-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-xs text-text-muted flex items-center gap-1.5 uppercase tracking-wider">
                <span className="text-accent font-semibold font-mono">{"//"}</span>
                {text.heroAnnotation}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.05]">
              Rodrigo Normando
            </h1>
            <p className="text-lg sm:text-xl font-medium text-text-secondary font-mono tracking-tight">
              {text.role}
            </p>
            <div className="pt-1">
              <a
                href="#certification"
                aria-label={text.certification.heroBadgeAriaLabel}
                className="inline-flex items-center gap-2 rounded-xs border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 hover:border-emerald-500/60 transition-colors"
              >
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{text.certification.heroBadge}</span>
              </a>
            </div>
          </div>

          {/* Profile Skills List */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5 font-mono text-[11px]">
            <span className="px-2 py-0.5 rounded-xs border border-border bg-surface text-text-secondary font-medium">
              Next.js
            </span>
            <span className="px-2 py-0.5 rounded-xs border border-border bg-surface text-text-secondary font-medium">
              TypeScript
            </span>
            <span className="px-2 py-0.5 rounded-xs border border-border bg-surface text-text-secondary font-medium">
              React
            </span>
            <span className="px-2 py-0.5 rounded-xs border border-border bg-surface text-text-secondary font-medium">
              Angular
            </span>
            <span className="px-2 py-0.5 rounded-xs border border-border bg-surface text-text-secondary font-medium">
              Python / FastAPI
            </span>
            <span className="px-2 py-0.5 rounded-xs border border-border bg-surface text-text-secondary font-medium">
              RAG & Vectors
            </span>
            <span className="px-2 py-0.5 rounded-xs border border-border bg-surface text-text-secondary font-medium">
              LLM Orchestration
            </span>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-text-secondary max-w-2xl">
            {text.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#selected-work"
              className="inline-flex items-center gap-2 rounded-xs bg-foreground px-4 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-background hover:bg-foreground/90 transition-all shadow-xs"
              aria-label={text.workTitle}
            >
              <span>{text.workTitle}</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href={getLocalizedPath("/experience", locale)}
              className="rounded-xs border border-border bg-surface px-4 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-foreground hover:border-text-muted transition-colors"
            >
              {text.experienceLabel}
            </Link>
            <Link
              href={getLocalizedPath("/apps", locale)}
              className="rounded-xs border border-border bg-surface px-4 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-foreground hover:border-text-muted transition-colors"
            >
              {text.projectsLabel}
            </Link>
          </div>
        </div>

        {/* Full-Width Interactive AI Architecture Diagram (SVG + Motion) */}
        <div className="w-full pt-1">
          <AIArchitectureHero />
        </div>
      </section>

      {/* Scroll-linked Typographic Ticker */}
      <EditorialTicker />

      {/* Selected Work Section with Sticky Preview */}
      <div id="selected-work">
        <SelectedWork locale={locale} />
      </div>

      {/* Microsoft AI-103 Certification */}
      <section
        id="certification"
        className="space-y-6 pt-4 scroll-mt-20"
        aria-labelledby="certification-heading"
      >
        <div className="border-b border-border pb-3 flex items-center justify-between gap-4">
          <h2
            id="certification-heading"
            className="font-mono text-sm uppercase tracking-wider font-bold text-foreground"
          >
            {"// "}{text.certification.sectionTitle}
          </h2>
          <span className="font-mono text-xs text-text-muted">
            {text.certification.examCode}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Earned Credential Card */}
          <div className="lg:col-span-5 rounded-xs border border-border bg-surface p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <span className="uppercase tracking-wider text-text-muted font-semibold">
                MICROSOFT // AI-103
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xs border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {text.certification.statusBadge}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xs border border-border bg-surface-muted">
                  <Award className="h-4 w-4 text-foreground" aria-hidden="true" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground leading-snug">
                    {text.certification.credentialTitle}
                  </h3>
                  <p className="font-mono text-xs text-text-muted">
                    {text.certification.examName}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-text-secondary">
              {text.certification.summary}
            </p>

            <dl className="grid grid-cols-2 gap-2 pt-3 border-t border-border font-mono">
              {text.certification.meta.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xs border border-border bg-surface-card p-2.5 space-y-0.5"
                >
                  <dt className="text-[10px] uppercase tracking-wider text-text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-xs font-semibold text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-1">
              <a
                href={AI103_EXAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-foreground hover:text-accent transition-colors"
              >
                <span>{text.certification.officialLinkLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: What is Exam AI-103? */}
          <div className="lg:col-span-7 rounded-xs border border-border bg-surface p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground">
                {text.certification.aboutTitle}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-text-secondary">
                {text.certification.aboutBody}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-text-muted">
                <span>{"// "}{text.certification.domainsTitle}</span>
                <span>01 — 05</span>
              </div>

              <ul className="divide-y divide-border border border-border rounded-xs bg-surface-card">
                {text.certification.domains.map((domain) => (
                  <li
                    key={domain.code}
                    className="p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-[11px] font-semibold text-text-muted shrink-0">
                          [{domain.code}]
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-foreground">
                          {domain.title}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-text-secondary pl-0 sm:pl-8">
                        {domain.detail}
                      </p>
                    </div>
                    <span className="self-start shrink-0 rounded-xs border border-border bg-surface-muted px-2 py-0.5 font-mono text-[11px] font-semibold text-foreground">
                      {domain.weight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills in Context */}
      <section className="space-y-6 pt-4" aria-label={text.skillsTitle}>
        <div className="border-b border-border pb-3 flex items-center justify-between">
          <h2 className="font-mono text-sm uppercase tracking-wider font-bold text-foreground">
            {"// "}{text.skillsTitle}
          </h2>
          <span className="font-mono text-xs text-text-muted">
            01 — 03
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {text.groups.map((group, index) => {
            const Icon = skillIcons[index] || Code2;
            return (
              <div
                key={group.title}
                className="rounded-xs border border-border bg-surface p-5 space-y-3 hover:border-text-muted transition-colors font-mono"
              >
                <div className="w-8 h-8 rounded-xs bg-surface-muted flex items-center justify-center border border-border">
                  <Icon className="h-4 w-4 text-foreground" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-foreground">{group.title}</h3>
                <ul className="space-y-1 text-xs leading-relaxed text-text-secondary">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="text-accent font-bold">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Card */}
      <ContactCard locale={locale} />
    </div>
  );
}
