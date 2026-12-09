import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AISearchUniverseGraph } from "@/components/hero/AISearchUniverseGraph";

export const AISearchUniverseSection: React.FC = () => {
  return (
    <section
      id="search-universe"
      className="scroll-mt-[84px] md:scroll-mt-[96px] py-[96px] md:py-[128px] border-b border-brand-border/60"
    >
      <Container>
        <SectionHeader
          eyebrow="SYSTEM TOPOLOGY"
          title="SEARCH IS BECOMING AN ECOSYSTEM."
          description="Modern search operates as a dynamic knowledge network where authority, entity validation, and user intent flow through multimodal generative answer engines."
        />

        <div className="mt-[48px]">
          <AISearchUniverseGraph />
        </div>
      </Container>
    </section>
  );
};
