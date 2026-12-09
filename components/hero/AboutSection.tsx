import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { BRAND_CONFIG } from "@/data/navigation";
import { CheckCircle, ArrowRight } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-[84px] md:scroll-mt-[96px] py-[96px] md:py-[128px]">
      <Container>
        <SectionHeader
          eyebrow="BACKGROUND & PHILOSOPHY"
          title="ABOUT DIXITH"
          description="AI Search Strategist focused on SEO, search systems and emerging AI discovery experiences."
        />

        <div className="mt-[48px] grid grid-cols-1 lg:grid-cols-12 gap-[48px] lg:gap-[32px] items-center">
          {/* Left: Executive Profile & Direction Brief (5 cols — complements Hero portrait without duplicating it) */}
          <div className="lg:col-span-5">
            <div className="bg-brand-surface border border-brand-border rounded-lg p-[24px] sm:p-[28px] flex flex-col justify-between gap-[24px] shadow-xl">
              <div className="flex items-center justify-between pb-[16px] border-b border-brand-border-subtle">
                <Badge variant="outline" size="sm">Executive Profile</Badge>
                <span className="font-mono text-[11px] text-brand-text-muted tracking-widest">DK</span>
              </div>

              <div className="space-y-[12px]">
                <div>
                  <p className="font-display text-[22px] font-bold text-brand-text-primary tracking-tight">
                    {BRAND_CONFIG.fullName}
                  </p>
                  <p className="font-mono text-[12px] text-brand-accent-text mt-[4px] uppercase tracking-wider">
                    {BRAND_CONFIG.title}
                  </p>
                </div>
                <p className="text-[14px] sm:text-[15px] text-brand-text-secondary leading-relaxed font-sans">
                  Focused on how enterprise web architecture, structured knowledge graphs, and empirical AI search testing converge to build durable information discovery.
                </p>
              </div>

              <dl className="space-y-[14px] pt-[16px] border-t border-brand-border-subtle">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-accent-text mb-[3px]">
                    CORE BACKGROUND
                  </dt>
                  <dd className="text-[13px] text-brand-text-secondary font-sans leading-relaxed">
                    Enterprise SEO, international search systems, healthcare and e-commerce discovery architecture.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-accent-text mb-[3px]">
                    RESEARCH INITIATIVE
                  </dt>
                  <dd className="text-[13px] text-brand-text-secondary font-sans leading-relaxed">
                    AI Search Lab — structured multi-engine evaluation across generative and retrieval systems.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-accent-text mb-[3px]">
                    PROFESSIONAL DIRECTION
                  </dt>
                  <dd className="text-[13px] text-brand-text-secondary font-sans leading-relaxed">
                    Translating retrieval research into reliable digital products, measurement systems, and search strategy.
                  </dd>
                </div>
              </dl>

              <div className="pt-[16px] border-t border-brand-border-subtle flex items-center justify-between font-mono text-[11px] text-brand-text-muted">
                <span>DIXITH · PORTFOLIO</span>
                <span>{BRAND_CONFIG.tagline.toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Right: Core Positioning & Philosophy Principles (7 cols) */}
          <div className="lg:col-span-7 space-y-[32px]">
            <div className="space-y-[16px]">
              <h3 className="font-display text-[28px] font-bold text-brand-text-primary leading-tight">
                Engineering Visibility Across Information Networks
              </h3>
              <p className="text-[16px] md:text-[18px] text-brand-text-secondary leading-relaxed font-sans">
                As search shifts from traditional link indexing to LLM synthesis and RAG retrieval, establishing persistent entity trust is paramount. I work with organizations to research, test, and build search architectures that remain discoverable across both traditional search engines and AI answer systems.
              </p>
            </div>

            {/* Philosophy Block */}
            <div className="bg-brand-surface/60 border border-brand-border p-[24px] rounded-lg">
              <div className="font-mono text-[11px] uppercase tracking-widest text-brand-accent-text mb-[8px]">
                OPERATING PHILOSOPHY
              </div>
              <p className="font-display text-[22px] font-bold text-brand-text-primary">
                &quot;{BRAND_CONFIG.philosophy}&quot;
              </p>
            </div>

            {/* Principles List */}
            <div className="space-y-[16px]">
              <div className="font-mono text-[12px] uppercase tracking-widest text-brand-text-muted">
                Core Principles:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
                {BRAND_CONFIG.principles.map((principle) => (
                  <div key={principle} className="flex items-start gap-[10px]">
                    <CheckCircle className="w-4 h-4 text-brand-accent shrink-0 mt-[3px]" />
                    <span className="text-[14px] text-brand-text-secondary font-sans">
                      {principle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Link to Full About Page */}
            <div className="pt-[8px]">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-brand-accent-text hover:text-brand-accent-light transition-colors px-5 py-2.5 rounded-lg border border-brand-accent/30 hover:border-brand-accent bg-brand-surface hover:bg-brand-surface-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
              >
                <span>Read Full Strategic Profile &amp; Philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
