import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import dixithPortrait from "@/public/images/dixith-kumar-portrait.jpg";
import { ArrowRight, Compass } from "lucide-react";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-[104px] sm:pt-[124px] lg:pt-[144px] pb-[64px] md:pb-[112px] overflow-hidden">
      {/* Subtle deep ambient glow — restrained, non-glowing */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-accent/5 blur-[160px] pointer-events-none rounded-full" />

      <Container>
        {/* 7 / 5 Column Editorial Composition with Strong Whitespace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[48px] items-center">
          
          {/* Left Column (7 Cols Desktop) — Editorial Content */}
          <div className="lg:col-span-7 space-y-[24px] sm:space-y-[28px]">
            {/* Technical Metadata Tag */}
            <div className="inline-flex items-center gap-[8px] font-mono text-[11px] tracking-[0.22em] text-brand-accent-text uppercase font-medium">
              <span className="w-[5px] h-[5px] rounded-full bg-brand-accent" />
              RESEARCH · STRATEGY · EXPERIMENTATION
            </div>

            {/* Signature Headline */}
            <div className="space-y-[14px]">
              <h1 className="font-display text-[38px] sm:text-[54px] lg:text-[76px] font-bold tracking-[-0.03em] text-brand-text-primary leading-[0.98]">
                SEARCH <br />
                <span className="text-brand-accent">FORWARD</span>
              </h1>
              <div className="font-mono text-[13px] tracking-[0.2em] text-brand-text-muted uppercase">
                AI SEARCH STRATEGIST
              </div>
            </div>

            {/* Supporting Positioning Statement */}
            <p className="text-[17px] sm:text-[20px] text-brand-text-secondary leading-[1.6] font-sans max-w-xl font-normal">
              I research how people, businesses and information are discovered across modern search.
            </p>

            {/* Editorial CTAs */}
            <div className="pt-[8px] flex flex-wrap items-center gap-[14px] sm:gap-[16px]">
              <Button
                href="#research"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Explore Research
              </Button>
              <Button
                href="#search-lab"
                variant="secondary"
                size="lg"
                icon={<Compass className="w-4 h-4 text-brand-accent" />}
              >
                AI Search Lab
              </Button>
            </div>
          </div>

          {/* Right Column (5 Cols Desktop) — Personal Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[420px] rounded-lg border border-brand-border/80 bg-brand-bg-secondary/70 p-[8px] sm:p-[10px] shadow-2xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-brand-surface">
                <Image
                  src={dixithPortrait}
                  alt="Portrait of Dixith Kumar"
                  placeholder="blur"
                  quality={90}
                  sizes="(max-width: 640px) 304px, (max-width: 1024px) 340px, 400px"
                  className="w-full h-full object-cover object-[50%_15%]"
                />
              </div>
              <figcaption className="pt-[10px] pb-[4px] px-[6px] flex items-center justify-between gap-[12px] font-mono text-[11px] text-brand-text-muted">
                <span className="text-brand-text-primary font-medium tracking-[0.12em] uppercase">
                  Dixith Kumar
                </span>
                <span className="tracking-wider text-brand-text-muted">
                  Search Forward
                </span>
              </figcaption>
            </figure>
          </div>

        </div>
      </Container>
    </section>
  );
};
