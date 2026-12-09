"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { KnowledgeNodeLogo } from "./KnowledgeNodeLogo";
import { NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const isRouteActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-brand-bg/85 backdrop-blur-md border-b border-brand-border/60 py-[14px]"
          : "bg-transparent py-[20px] lg:py-[24px]"
      )}
    >
      <Container>
        <div className="flex items-center justify-between gap-[16px]">
          {/* Brand Mark */}
          <Link
            href="/"
            aria-label="DIXITH — Home"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
          >
            <KnowledgeNodeLogo size={26} />
          </Link>

          {/* Editorial Desktop Navigation (1024px+ to prevent tablet clipping/wrapping) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-[18px] xl:gap-[28px]"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap text-[13px] font-sans font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm py-1 relative group tracking-[0.01em]",
                    active
                      ? "text-brand-text-primary"
                      : "text-brand-text-secondary hover:text-brand-text-primary"
                  )}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="hidden xl:inline-block ml-[6px] text-[9px] font-mono font-medium px-[6px] py-[1.5px] bg-brand-accent/15 text-brand-accent-hover rounded-pill border border-brand-accent/25 tracking-widest uppercase align-middle">
                      {item.badge}
                    </span>
                  )}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 right-0 h-[1px] bg-brand-accent transition-transform duration-200 origin-left",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Directional Action */}
          <div className="hidden lg:flex items-center gap-[8px] xl:gap-[10px] shrink-0">
            <Link
              href="/search"
              aria-label="Search DIXITH Knowledge Base"
              aria-current={isRouteActive("/search") ? "page" : undefined}
              className={cn(
                "p-[8px] rounded-interactive border bg-brand-surface/40 hover:bg-brand-surface/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                isRouteActive("/search")
                  ? "text-brand-text-primary border-brand-accent/60"
                  : "text-brand-text-secondary hover:text-brand-text-primary border-brand-border/70 hover:border-brand-accent/50"
              )}
            >
              <Search className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/ask-dixith"
              aria-label="Ask DIXITH Knowledge Base"
              aria-current={isRouteActive("/ask-dixith") ? "page" : undefined}
              className={cn(
                "whitespace-nowrap inline-flex items-center gap-[6px] text-[12px] font-mono rounded-interactive border bg-brand-surface/40 hover:bg-brand-surface/80 px-[10px] py-[6px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                isRouteActive("/ask-dixith")
                  ? "text-brand-text-primary border-brand-accent/60"
                  : "text-brand-text-secondary hover:text-brand-text-primary border-brand-border/70 hover:border-brand-accent/50"
              )}
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-accent-text" />
              <span>Ask DIXITH</span>
            </Link>
            <Link
              href="/#connect"
              className="whitespace-nowrap group inline-flex items-center gap-[6px] text-[13px] font-mono font-medium text-brand-text-primary hover:text-brand-accent-text transition-colors py-[6px] px-[12px] rounded-interactive border border-brand-border/70 hover:border-brand-accent/50 bg-brand-surface/40 hover:bg-brand-surface/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <span>Connect</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>

          {/* Mobile & Tablet Menu & Search Button */}
          <div className="flex lg:hidden items-center gap-[8px] shrink-0">
            <Link
              href="/search"
              aria-label="Search DIXITH Knowledge Base"
              aria-current={isRouteActive("/search") ? "page" : undefined}
              className="p-[9px] min-h-[40px] min-w-[40px] flex items-center justify-center text-brand-text-secondary hover:text-brand-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-interactive border border-brand-border/60 bg-brand-surface/60 transition-colors"
            >
              <Search className="w-4 h-4" />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-[9px] min-h-[40px] min-w-[40px] flex items-center justify-center text-brand-text-secondary hover:text-brand-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-interactive border border-brand-border/60 bg-brand-surface/60 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-brand-bg-secondary/95 backdrop-blur-xl border-b border-brand-border px-[20px] py-[20px] space-y-[16px] max-h-[calc(100vh-76px)] overflow-y-auto"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-[4px]">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between text-[15px] font-sans font-medium py-[10px] px-[12px] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                    active
                      ? "bg-brand-surface text-brand-accent-text border border-brand-accent/30"
                      : "text-brand-text-primary hover:bg-brand-surface/80"
                  )}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-mono px-[7px] py-[2px] bg-brand-accent/15 text-brand-accent-hover rounded-pill border border-brand-accent/25">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="pt-[14px] border-t border-brand-border/60 space-y-2">
            <Link
              href="/search"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isRouteActive("/search") ? "page" : undefined}
              className="flex items-center justify-between w-full text-[14px] font-mono font-medium text-brand-text-primary bg-brand-surface border border-brand-border/80 px-[16px] py-[10px] rounded-interactive hover:border-brand-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-brand-accent-text" />
                <span>Search Knowledge Base</span>
              </div>
              <span className="font-mono text-[11px] text-brand-text-muted">/search</span>
            </Link>
            <Link
              href="/ask-dixith"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isRouteActive("/ask-dixith") ? "page" : undefined}
              className="flex items-center justify-between w-full text-[14px] font-mono font-medium text-brand-text-primary bg-brand-surface border border-brand-border/80 px-[16px] py-[10px] rounded-interactive hover:border-brand-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-accent-text" />
                <span>Ask DIXITH</span>
              </div>
              <span className="font-mono text-[11px] text-brand-text-muted">/ask-dixith</span>
            </Link>
            <Link
              href="/#connect"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between w-full text-[14px] font-mono font-medium text-brand-text-primary bg-brand-surface border border-brand-border/80 px-[16px] py-[10px] rounded-interactive hover:border-brand-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <span>Connect</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
