"use client";

import { ProductTour } from "./product-tour";
import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, Menu, Store, X } from "lucide-react";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export type HeroThemeMode = "auto" | "light" | "dark";

export interface NavItem {
  label: string;
  href?: string;
}

export interface PartnerLogo {
  name: string;
  style: "serif" | "caps" | "mono" | "italic" | "bold" | "geometric";
}

export interface SkylineFreelanceHeroProps {
  brandName?: string;
  headlineLine1?: string;
  headlineLine2?: string;
  subheadline?: string;
  primaryCtaLabel?: string;
  navCtaLabel?: string;
  secondaryCtaLabel?: string;
  navItems?: NavItem[];
  dashboardImageUrl?: string;
  dashboardImageAlt?: string;
  skyImageUrl?: string;
  trustedByText?: string;
  partners?: PartnerLogo[];
  tiltAngle?: number;
  theme?: HeroThemeMode;
  ctaVariant?: "template" | "app";
  showTrustedBy?: boolean;
  secondaryCtaHref?: string;
  onPrimaryCtaClick?: () => void;
  onSecondaryCtaClick?: () => void;
  className?: string;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "El producto", href: "#producto" },
  { label: "Para tu equipo", href: "#equipo" },
  { label: "Preguntas", href: "#preguntas" },
];

const DEFAULT_PARTNERS: PartnerLogo[] = [
  { name: "Nordvik", style: "bold" },
  { name: "SOLVANE", style: "caps" },
  { name: "MARLOWE", style: "mono" },
  { name: "luminous", style: "serif" },
  { name: "Kestrel", style: "italic" },
  { name: "Aurelia", style: "geometric" },
];

const DEFAULT_SKY_IMAGE =
  "https://cdn.21st.dev/assets/mirror/59/59fd4f635cf48b4a9f4997f5ec73cf14f851954e44f2cdfd673818c98288c9ae.jpg";

const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_SCRUB_DISTANCE = 360;
const NAV_SPY_LINE_RATIO = 0.5;

function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#285e49] text-white",
        className,
      )}
    >
      <Store className="h-3.5 w-3.5" aria-hidden="true" />
    </span>
  );
}

function VolumetricCloudBank({
  side,
  fillClass,
  highlightClass,
  shadeClass,
  uid,
}: {
  side: "left" | "right";
  fillClass: string;
  highlightClass: string;
  shadeClass: string;
  uid: string;
}) {
  const blurId = `cloud-blur-${side}-${uid}`;
  const isRight = side === "right";

  return (
    <svg
      viewBox="0 0 560 320"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full select-none", isRight && "-scale-x-100")}
    >
      <defs>
        <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <g filter={`url(#${blurId})`} className={shadeClass}>
        <ellipse cx="165" cy="236" rx="185" ry="42" />
        <ellipse cx="320" cy="244" rx="165" ry="34" />
      </g>
      <g filter={`url(#${blurId})`} className={fillClass}>
        <ellipse cx="85" cy="182" rx="125" ry="58" />
        <ellipse cx="190" cy="158" rx="140" ry="64" />
        <ellipse cx="305" cy="186" rx="130" ry="52" />
        <ellipse cx="410" cy="214" rx="115" ry="40" />
        <ellipse cx="230" cy="212" rx="235" ry="46" />
      </g>
      <g filter={`url(#${blurId})`} className={highlightClass}>
        <ellipse cx="178" cy="134" rx="92" ry="38" />
        <ellipse cx="282" cy="162" rx="84" ry="32" />
        <ellipse cx="90" cy="158" rx="78" ry="32" />
      </g>
    </svg>
  );
}

function PartnerWordmark({
  partner,
  monoBadgeTextClass,
}: {
  partner: PartnerLogo;
  monoBadgeTextClass: string;
}) {
  switch (partner.style) {
    case "caps":
      return (
        <span className="inline-flex items-center text-[18px] font-extrabold tracking-[-0.015em] uppercase sm:text-[19.5px]">
          {partner.name}
        </span>
      );
    case "mono":
      return (
        <span className="inline-flex items-center gap-2 text-[15.5px] font-medium tracking-[0.06em] uppercase sm:text-[16.5px]">
          <span className="inline-flex h-[24px] w-[24px] items-center justify-center rounded-[5px] bg-current text-[13px] font-bold leading-none">
            <span className={monoBadgeTextClass}>M</span>
          </span>
          {partner.name}
        </span>
      );
    case "serif":
      return (
        <span className="inline-flex items-center gap-2 text-[19px] font-semibold tracking-[-0.03em] sm:text-[20.5px]">
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 3.2c.65 3.6 3.2 6.15 6.8 6.8-3.6.65-6.15 3.2-6.8 6.8-.65-3.6-3.2-6.15-6.8-6.8 3.6-.65 6.15-3.2 6.8-6.8z"
              fill="currentColor"
            />
          </svg>
          {partner.name}
        </span>
      );
    case "italic":
      return (
        <span className="inline-flex items-center font-serif text-[22px] font-semibold italic tracking-[-0.02em] sm:text-[24px]">
          {partner.name}
        </span>
      );
    case "geometric":
      return (
        <span className="inline-flex items-center gap-2 text-[18px] font-bold tracking-[-0.02em] sm:text-[19px]">
          <svg
            width="19"
            height="19"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="10"
              y="1.5"
              width="12"
              height="12"
              rx="2.5"
              transform="rotate(45 10 1.5)"
              fill="currentColor"
            />
            <circle
              cx="10"
              cy="10"
              r="2.5"
              className={cn("fill-current", monoBadgeTextClass)}
            />
          </svg>
          {partner.name}
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-2 text-[18.5px] font-semibold tracking-[-0.025em] sm:text-[19.5px]">
          <svg
            width="24"
            height="16"
            viewBox="0 0 24 16"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="1"
              y="1.5"
              width="22"
              height="13"
              rx="6.5"
              fill="currentColor"
            />
            <circle
              cx="7.5"
              cy="8"
              r="4"
              className={cn("fill-current", monoBadgeTextClass)}
            />
          </svg>
          {partner.name}
        </span>
      );
  }
}

export const SkylineFreelanceHero = React.forwardRef<
  HTMLElement,
  SkylineFreelanceHeroProps
>(function SkylineFreelanceHero(
  {
    brandName = "Blueprint",
    headlineLine1 = "Tu almacén, en orden.",
    headlineLine2 = "Tu día, más simple.",
    subheadline = "Ventas, inventario y cuentas claras, en un solo lugar. Dedica menos tiempo a administrar y más a tus vecinos.",
    primaryCtaLabel = "Explorar demostración",
    navCtaLabel,
    secondaryCtaLabel = "Conocer el producto",
    navItems = DEFAULT_NAV_ITEMS,
    dashboardImageUrl = "",
    dashboardImageAlt = "Vista previa del panel de Blueprint",
    skyImageUrl = DEFAULT_SKY_IMAGE,
    trustedByText = "Pensado para almacenes, minimarkets y negocios familiares",
    partners = DEFAULT_PARTNERS,
    tiltAngle = 18,
    theme = "light",
    ctaVariant = "template",
    showTrustedBy = true,
    secondaryCtaHref,
    onPrimaryCtaClick,
    onSecondaryCtaClick,
    className,
  },
  ref,
) {
  const reducedMotion = Boolean(useReducedMotion());
  const uid = useId().replace(/:/g, "");
  const navPillLayoutId = `nav-pill-${uid}`;
  const dashboardRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const navItemsRef = useRef(navItems);
  navItemsRef.current = navItems;
  const navSpyPausedUntilRef = useRef(0);

  const clampedTilt = Math.max(
    0,
    Math.min(35, Number.isFinite(tiltAngle) ? tiltAngle : 18),
  );
  const rawScrollProgress = useMotionValue(0);
  const smoothScrollProgress = useSpring(rawScrollProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  });

  const dashboardRotateX = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [Math.min(clampedTilt, 14), 0],
  );
  const dashboardScale = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [0.96, 1],
  );
  const dashboardTranslateY = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [18, 0],
  );
  const bezelSheenOpacity = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0.15, 0.15] : [0.65, 0.14],
  );
  const cloudFarY = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, -24],
  );
  const cloudNearY = useTransform(
    smoothScrollProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, -52],
  );

  const isAuto = theme === "auto";
  const isDark = theme === "dark";

  useEffect(() => {
    setImgError(false);
  }, [dashboardImageUrl]);

  useEffect(() => {
    let frame = 0;
    const measureScrollState = () => {
      const windowY = typeof window !== "undefined" ? window.scrollY : 0;
      let ancestorY = 0;
      let parent = sectionRef.current?.parentElement ?? null;
      while (parent) {
        if (parent.scrollTop > 0) {
          ancestorY = Math.max(ancestorY, parent.scrollTop);
        }
        parent = parent.parentElement;
      }

      const activeScrollY = Math.max(windowY, ancestorY);
      setIsScrolled(activeScrollY > 40);

      const progress = Math.max(
        0,
        Math.min(1, activeScrollY / SCROLL_SCRUB_DISTANCE),
      );
      rawScrollProgress.set(reducedMotion ? 1 : progress);
    };

    const updateScrollState = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measureScrollState();
      });
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    document.addEventListener("scroll", updateScrollState, {
      passive: true,
      capture: true,
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      document.removeEventListener("scroll", updateScrollState, {
        capture: true,
      });
    };
  }, [rawScrollProgress, reducedMotion]);

  useEffect(() => {
    let frame = 0;

    const measureActiveSection = () => {
      if (performance.now() < navSpyPausedUntilRef.current) return;

      const line = window.innerHeight * NAV_SPY_LINE_RATIO;
      let nextActive = "";

      for (const item of navItemsRef.current) {
        if (!item.href?.startsWith("#")) continue;
        const target = document.getElementById(item.href.slice(1));
        if (!target) continue;
        const rect = target.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          nextActive = item.label;
          break;
        }
      }

      setActiveNav((prev) => (prev === nextActive ? prev : nextActive));
    };

    const updateActiveSection = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measureActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);
    document.addEventListener("scroll", updateActiveSection, {
      passive: true,
      capture: true,
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
      document.removeEventListener("scroll", updateActiveSection, {
        capture: true,
      });
    };
  }, []);

  const setMergedRef = (node: HTMLElement | null) => {
    sectionRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const scrollToTarget = (target: string) => {
    const el = document.querySelector(target);
    el?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const handlePrimaryCta = () => {
    onPrimaryCtaClick?.();
  };

  const handleSecondaryCta = () => {
    onSecondaryCtaClick?.();
    if (secondaryCtaHref) {
      scrollToTarget(secondaryCtaHref);
      return;
    }
    dashboardRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const handleNavClick = (item: NavItem) => {
    setActiveNav(item.label);
    setMobileMenuOpen(false);
    if (item.href?.startsWith("#")) {
      // Evita que el scroll-spy revierta el resaltado al inicio del scroll suave.
      navSpyPausedUntilRef.current = performance.now() + 800;
      scrollToTarget(item.href);
    }
  };

  const tokens = useMemo(() => {
    if (isAuto) {
      return {
        root: "bg-[#f9f8f8] text-[#171617] dark:bg-zinc-950 dark:text-zinc-50",
        skyLayer:
          "bg-[linear-gradient(180deg,#b7d3e6_0%,#cfe3ec_32%,#e6f0ef_62%,#f6faf7_84%,#fdfefd_100%)] dark:bg-[linear-gradient(180deg,#09111f_0%,#0f1c31_30%,#142238_62%,#111824_100%)]",
        skyImgOpacity:
          "opacity-55 mix-blend-normal dark:opacity-15 dark:mix-blend-luminosity",
        cloudFarFill: "fill-white/70 dark:fill-sky-200/[0.06]",
        cloudFarHighlight: "fill-white/85 dark:fill-sky-100/[0.08]",
        cloudFarShade: "fill-[#c9daec]/65 dark:fill-slate-950/35",
        cloudNearFill: "fill-white/92 dark:fill-sky-200/[0.09]",
        cloudNearHighlight: "fill-white dark:fill-white/[0.11]",
        cloudNearShade: "fill-[#bfd4ea]/60 dark:fill-slate-950/40",
        navPillScrolled:
          "bg-white/85 border-white/90 ring-1 ring-black/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_36px_-10px_rgba(15,23,42,0.14)] dark:bg-zinc-900/85 dark:border-zinc-700/70 dark:ring-white/[0.05] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_40px_-10px_rgba(0,0,0,0.65)]",
        navLink:
          "text-[#242326]/85 hover:text-[#111011] dark:text-zinc-300 dark:hover:text-white",
        navLinkActive: "text-[#111011] dark:text-white",
        navHoverPill:
          "bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:bg-white/[0.09] dark:shadow-none",
        brandText: "text-[#161516] dark:text-zinc-50",
        headline: "text-[#173e32] dark:text-zinc-50",
        subheadline: "text-[#5f7268] dark:text-zinc-300",
        primaryBtn:
          "bg-gradient-to-b from-[#2f6b56] via-[#255e4c] to-[#194f43] text-white border border-[#2f6b56]/70 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.28),inset_0_-1px_1px_rgba(0,0,0,0.45),0_12px_28px_-8px_rgba(18,16,17,0.52),0_2px_6px_rgba(18,16,17,0.2)] hover:from-[#3a7a63] hover:via-[#2b6a56] hover:to-[#1d5a4b] dark:from-white dark:via-zinc-100 dark:to-zinc-200 dark:text-zinc-950 dark:border-white/80 dark:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_12px_28px_-8px_rgba(0,0,0,0.55)]",
        primarySheen:
          "bg-gradient-to-r from-transparent via-white/25 to-transparent dark:via-black/10",
        secondaryBtn:
          "bg-white/60 text-[#181617] border border-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_24px_-10px_rgba(15,23,42,0.14),0_1px_2px_rgba(15,23,42,0.06)] hover:bg-white/85 dark:bg-zinc-900/65 dark:text-zinc-100 dark:border-zinc-700/80 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_8px_24px_-10px_rgba(0,0,0,0.5)] dark:hover:bg-zinc-800/85",
        frameBezel:
          "bg-white/55 border-white/85 ring-1 ring-black/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_-8px_36px_-18px_rgba(15,23,42,0.16)] dark:bg-zinc-900/65 dark:border-zinc-700/65 dark:ring-white/[0.05] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_-10px_42px_-16px_rgba(0,0,0,0.65)]",
        frameInner:
          "bg-white border-zinc-200/85 dark:bg-zinc-950 dark:border-zinc-800",
        trustedSection: "bg-[#f9f8f8] dark:bg-zinc-950",
        trustedCaption: "text-[#6b6b70] dark:text-zinc-400",
        partnerText: "text-[#68686d] dark:text-zinc-400",
        monoBadgeText: "text-[#f9f8f8] dark:text-zinc-950",
        marqueeFadeLeft:
          "bg-gradient-to-r from-[#f9f8f8] via-[#f9f8f8]/85 to-transparent dark:from-zinc-950 dark:via-zinc-950/85",
        marqueeFadeRight:
          "bg-gradient-to-l from-[#f9f8f8] via-[#f9f8f8]/85 to-transparent dark:from-zinc-950 dark:via-zinc-950/85",
        drawer:
          "bg-white/95 border-zinc-200/90 dark:bg-zinc-900/95 dark:border-zinc-800",
        mutedText: "text-zinc-500 dark:text-zinc-400",
      };
    }
    if (isDark) {
      return {
        root: "bg-zinc-950 text-zinc-50",
        skyLayer:
          "bg-[linear-gradient(180deg,#09111f_0%,#0f1c31_30%,#142238_62%,#111824_100%)]",
        skyImgOpacity: "opacity-15 mix-blend-luminosity",
        cloudFarFill: "fill-sky-200/[0.06]",
        cloudFarHighlight: "fill-sky-100/[0.08]",
        cloudFarShade: "fill-slate-950/35",
        cloudNearFill: "fill-sky-200/[0.09]",
        cloudNearHighlight: "fill-white/[0.11]",
        cloudNearShade: "fill-slate-950/40",
        navPillScrolled:
          "bg-zinc-900/85 border-zinc-700/70 ring-1 ring-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_40px_-10px_rgba(0,0,0,0.65)]",
        navLink: "text-zinc-300 hover:text-white",
        navLinkActive: "text-white",
        navHoverPill: "bg-white/[0.09]",
        brandText: "text-zinc-50",
        headline: "text-zinc-50",
        subheadline: "text-zinc-300",
        primaryBtn:
          "bg-gradient-to-b from-white via-zinc-100 to-zinc-200 text-zinc-950 border border-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_12px_28px_-8px_rgba(0,0,0,0.55)] hover:from-white hover:to-zinc-100",
        primarySheen:
          "bg-gradient-to-r from-transparent via-black/10 to-transparent",
        secondaryBtn:
          "bg-zinc-900/65 text-zinc-100 border border-zinc-700/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_8px_24px_-10px_rgba(0,0,0,0.5)] hover:bg-zinc-800/85",
        frameBezel:
          "bg-zinc-900/65 border-zinc-700/65 ring-1 ring-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_-10px_42px_-16px_rgba(0,0,0,0.65)]",
        frameInner: "bg-zinc-950 border-zinc-800",
        trustedSection: "bg-zinc-950",
        trustedCaption: "text-zinc-400",
        partnerText: "text-zinc-400",
        monoBadgeText: "text-zinc-950",
        marqueeFadeLeft:
          "bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-transparent",
        marqueeFadeRight:
          "bg-gradient-to-l from-zinc-950 via-zinc-950/85 to-transparent",
        drawer: "bg-zinc-900/95 border-zinc-800",
        mutedText: "text-zinc-400",
      };
    }
    return {
      root: "bg-[#f9f8f8] text-[#171617]",
      skyLayer:
        "bg-[linear-gradient(180deg,#b7d3e6_0%,#cfe3ec_32%,#e6f0ef_62%,#f6faf7_84%,#fdfefd_100%)]",
      skyImgOpacity: "opacity-55",
      cloudFarFill: "fill-white/70",
      cloudFarHighlight: "fill-white/85",
      cloudFarShade: "fill-[#c9daec]/65",
      cloudNearFill: "fill-white/92",
      cloudNearHighlight: "fill-white",
      cloudNearShade: "fill-[#bfd4ea]/60",
      navPillScrolled:
        "bg-white/85 border-white/90 ring-1 ring-black/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_36px_-10px_rgba(15,23,42,0.14)]",
      navLink: "text-[#242326]/85 hover:text-[#111011]",
      navLinkActive: "text-[#111011]",
      navHoverPill: "bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]",
      brandText: "text-[#161516]",
      headline: "text-[#173e32]",
      subheadline: "text-[#5f7268]",
      primaryBtn:
        "bg-gradient-to-b from-[#2f6b56] via-[#255e4c] to-[#194f43] text-white border border-[#2f6b56]/70 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.28),inset_0_-1px_1px_rgba(0,0,0,0.45),0_12px_28px_-8px_rgba(18,16,17,0.52),0_2px_6px_rgba(18,16,17,0.2)] hover:from-[#3a7a63] hover:via-[#2b6a56] hover:to-[#1d5a4b]",
      primarySheen:
        "bg-gradient-to-r from-transparent via-white/25 to-transparent",
      secondaryBtn:
        "bg-white/60 text-[#181617] border border-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_24px_-10px_rgba(15,23,42,0.14),0_1px_2px_rgba(15,23,42,0.06)] hover:bg-white/85",
      frameBezel:
        "bg-white/55 border-white/85 ring-1 ring-black/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_-8px_36px_-18px_rgba(15,23,42,0.16)]",
      frameInner: "bg-white border-zinc-200/85",
      trustedSection: "bg-[#f9f8f8]",
      trustedCaption: "text-[#6b6b70]",
      partnerText: "text-[#68686d]",
      monoBadgeText: "text-[#f9f8f8]",
      marqueeFadeLeft:
        "bg-gradient-to-r from-[#f9f8f8] via-[#f9f8f8]/85 to-transparent",
      marqueeFadeRight:
        "bg-gradient-to-l from-[#f9f8f8] via-[#f9f8f8]/85 to-transparent",
      drawer: "bg-white/95 border-zinc-200/90",
      mutedText: "text-zinc-500",
    };
  }, [isAuto, isDark]);

  const repeatedPartners = useMemo(
    () => [...partners, ...partners],
    [partners],
  );

  const headlineLine1Words = useMemo(
    () => headlineLine1.trim().split(/\s+/).filter(Boolean),
    [headlineLine1],
  );
  const headlineLine2Words = useMemo(
    () => headlineLine2.trim().split(/\s+/).filter(Boolean),
    [headlineLine2],
  );
  const subheadlineWords = useMemo(
    () => subheadline.trim().split(/\s+/).filter(Boolean),
    [subheadline],
  );

  const highlightedNav = hoveredNav ?? activeNav;

  return (
    <section
      ref={setMergedRef}
      id="top"
      aria-label={`${brandName}: gestión para almacenes`}
      className={cn(
        "skyline-hero relative w-full overflow-x-clip antialiased",
        tokens.root,
        className,
      )}
    >
      <style>{`
        @keyframes skyline-marquee-${uid} {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .skyline-marquee-track-${uid} {
          animation: skyline-marquee-${uid} 28s linear infinite;
        }
        .skyline-marquee-track-${uid}:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .skyline-marquee-track-${uid} {
            animation: none;
          }
        }
      `}</style>

      <div className="sticky top-0 z-40 h-0 w-full overflow-visible">
        <div className="w-full px-4 pt-3 sm:px-6 sm:pt-4">
          <motion.header
            layout={!reducedMotion}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className={cn(
              "mx-auto flex items-center justify-between border backdrop-blur-md",
              isScrolled
                ? cn(
                    "max-w-[780px] rounded-full px-3.5 py-2 sm:px-5",
                    tokens.navPillScrolled,
                  )
                : "max-w-[1160px] rounded-full border-transparent bg-transparent px-2 py-2.5 backdrop-blur-none",
            )}
          >
            <a
              href="#top"
              onClick={handleBrandClick}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500",
                tokens.brandText,
              )}
            >
              <BrandMark />
              <span className="text-[17px] font-bold tracking-[-0.03em]">
                {brandName}
                <span className="text-emerald-600">.</span>
              </span>
            </a>

            <nav
              aria-label="Navegación principal"
              onMouseLeave={() => setHoveredNav(null)}
              className="hidden items-center gap-0.5 md:flex"
            >
              {navItems.map((item) => {
                const isHighlighted = highlightedNav === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onMouseEnter={() => setHoveredNav(item.label)}
                    onFocus={() => setHoveredNav(item.label)}
                    onBlur={() => setHoveredNav(null)}
                    onClick={() => handleNavClick(item)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500",
                      isHighlighted ? tokens.navLinkActive : tokens.navLink,
                    )}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : navPillLayoutId}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-0 rounded-full backdrop-blur-sm",
                          tokens.navHoverPill,
                        )}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className={cn(
                  "group relative hidden overflow-hidden rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-transform duration-200 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] md:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500",
                  tokens.primaryBtn,
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-[340%]",
                    tokens.primarySheen,
                  )}
                />
                <span className="relative z-10">
                  {navCtaLabel ?? primaryCtaLabel}
                </span>
              </button>

              <button
                type="button"
                aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className={cn(
                  "inline-flex h-9 w-9 items-center justify-center rounded-full md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500",
                  tokens.secondaryBtn,
                )}
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </motion.header>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className={cn(
                  "mx-auto mt-2 max-w-[780px] rounded-2xl border p-3 shadow-lg backdrop-blur-md md:hidden",
                  tokens.drawer,
                )}
              >
                <div className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={cn(
                        "w-full rounded-xl px-3.5 py-2 text-left text-[14px] font-medium",
                        activeNav === item.label
                          ? tokens.navLinkActive
                          : tokens.navLink,
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handlePrimaryCta();
                    }}
                    className={cn(
                      "mt-2 w-full rounded-full px-4 py-2.5 text-center text-[14px] font-medium",
                      tokens.primaryBtn,
                    )}
                  >
                    {navCtaLabel ?? primaryCtaLabel}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div
        className={cn(
          "relative w-full overflow-hidden pt-[76px]",
          tokens.skyLayer,
        )}
      >
        {skyImageUrl ? (
          <img
            decoding="async"
            src={skyImageUrl}
            alt=""
            aria-hidden="true"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
            style={{
              maskImage:
                "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.65) 65%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.65) 65%, rgba(0,0,0,0) 100%)",
            }}
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center",
              tokens.skyImgOpacity,
            )}
          />
        ) : null}

        <motion.div
          aria-hidden="true"
          style={{ y: cloudFarY }}
          className="pointer-events-none absolute inset-x-0 top-10 z-[1] mx-auto max-w-[1680px]"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 0.8 } : { opacity: 0, x: -36 }}
            animate={{ opacity: 0.8, x: 0 }}
            transition={{ duration: 0.95, delay: 0.04, ease: SMOOTH_EASE }}
            className="absolute -left-36 top-4 h-[260px] w-[480px] sm:-left-20 sm:h-[310px] sm:w-[560px]"
          >
            <VolumetricCloudBank
              side="left"
              fillClass={tokens.cloudFarFill}
              highlightClass={tokens.cloudFarHighlight}
              shadeClass={tokens.cloudFarShade}
              uid={`far-${uid}`}
            />
          </motion.div>
          <motion.div
            initial={reducedMotion ? { opacity: 0.8 } : { opacity: 0, x: 36 }}
            animate={{ opacity: 0.8, x: 0 }}
            transition={{ duration: 0.95, delay: 0.08, ease: SMOOTH_EASE }}
            className="absolute -right-36 top-0 h-[270px] w-[500px] sm:-right-20 sm:h-[320px] sm:w-[580px]"
          >
            <VolumetricCloudBank
              side="right"
              fillClass={tokens.cloudFarFill}
              highlightClass={tokens.cloudFarHighlight}
              shadeClass={tokens.cloudFarShade}
              uid={`far-${uid}`}
            />
          </motion.div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ y: cloudNearY }}
          className="pointer-events-none absolute inset-x-0 top-36 z-[2] mx-auto max-w-[1680px]"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.05, delay: 0.1, ease: SMOOTH_EASE }}
            className="absolute -left-44 top-10 h-[280px] w-[520px] sm:-left-28 sm:h-[340px] sm:w-[620px]"
          >
            <VolumetricCloudBank
              side="left"
              fillClass={tokens.cloudNearFill}
              highlightClass={tokens.cloudNearHighlight}
              shadeClass={tokens.cloudNearShade}
              uid={`near-${uid}`}
            />
          </motion.div>
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.05, delay: 0.14, ease: SMOOTH_EASE }}
            className="absolute -right-44 top-6 h-[290px] w-[540px] sm:-right-28 sm:h-[350px] sm:w-[640px]"
          >
            <VolumetricCloudBank
              side="right"
              fillClass={tokens.cloudNearFill}
              highlightClass={tokens.cloudNearHighlight}
              shadeClass={tokens.cloudNearShade}
              uid={`near-${uid}`}
            />
          </motion.div>
        </motion.div>

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] h-full w-full opacity-[0.024]"
        >
          <filter id={`sky-grain-${uid}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter={`url(#sky-grain-${uid})`} />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1160px] px-4 pb-0 pt-14 text-center sm:px-6 sm:pt-20 md:pt-24">
          <h1
            className={cn(
              "mx-auto max-w-[780px] text-balance text-[40px] font-bold leading-[1.03] tracking-[-0.04em] sm:text-[58px] lg:text-[70px]",
              tokens.headline,
            )}
          >
            <span className="block">
              {headlineLine1Words.map((word, idx) => (
                <React.Fragment key={`h1-l1-${idx}`}>
                  <motion.span
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 14, filter: "blur(12px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.56,
                      delay: 0.12 + idx * 0.065,
                      ease: SMOOTH_EASE,
                    }}
                    className="inline-block will-change-[transform,opacity,filter]"
                  >
                    {word}
                  </motion.span>
                  {idx < headlineLine1Words.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </span>
            <span className="block">
              {headlineLine2Words.map((word, idx) => {
                const globalIdx = headlineLine1Words.length + idx;
                return (
                  <React.Fragment key={`h1-l2-${idx}`}>
                    <motion.span
                      initial={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 14, filter: "blur(12px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.56,
                        delay: 0.12 + globalIdx * 0.065,
                        ease: SMOOTH_EASE,
                      }}
                      className="inline-block will-change-[transform,opacity,filter]"
                    >
                      {word}
                    </motion.span>
                    {idx < headlineLine2Words.length - 1 ? " " : null}
                  </React.Fragment>
                );
              })}
            </span>
          </h1>

          <p
            className={cn(
              "mx-auto mt-5 max-w-[540px] text-pretty text-[15.5px] font-normal leading-[1.6] tracking-[-0.01em] sm:text-[17px]",
              tokens.subheadline,
            )}
          >
            {subheadlineWords.map((word, idx) => (
              <React.Fragment key={`sub-${idx}`}>
                <motion.span
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 7, filter: "blur(8px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.44,
                    delay: 0.46 + idx * 0.026,
                    ease: SMOOTH_EASE,
                  }}
                  className="inline-block will-change-[transform,opacity,filter]"
                >
                  {word}
                </motion.span>
                {idx < subheadlineWords.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, scale: 0.96, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.52, delay: 0.64, ease: SMOOTH_EASE }}
            >
              <button
                type="button"
                onClick={handlePrimaryCta}
                className={
                  ctaVariant === "app"
                    ? "btn btn-primary"
                    : cn(
                        "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-7 py-3.5 text-[14.5px] font-medium transition-transform duration-200 hover:-translate-y-[1.5px] active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500",
                        tokens.primaryBtn,
                      )
                }
              >
                {ctaVariant === "app" ? null : (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-[340%]",
                      tokens.primarySheen,
                    )}
                  />
                )}
                <span
                  className={ctaVariant === "app" ? undefined : "relative z-10"}
                >
                  {primaryCtaLabel}
                </span>
              </button>
            </motion.div>

            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, scale: 0.96, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.52, delay: 0.74, ease: SMOOTH_EASE }}
            >
              <button
                type="button"
                onClick={handleSecondaryCta}
                className={
                  ctaVariant === "app"
                    ? "btn btn-outline"
                    : cn(
                        "group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-7 py-3.5 text-[14.5px] font-medium backdrop-blur-xl transition-transform duration-200 hover:-translate-y-[1.5px] active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500",
                        tokens.secondaryBtn,
                      )
                }
              >
                <span>{secondaryCtaLabel}</span>
              </button>
            </motion.div>
          </div>

          <div className="blueprint-hero-trust">
            <span>
              <Check /> Sin registro
            </span>
            <span>
              <Check /> Siete roles para explorar
            </span>
            <span>
              <Check /> Hecho para Chile
            </span>
          </div>
          <div
            ref={dashboardRef}
            style={{ perspective: "1200px" }}
            className="blueprint-tour-stage mx-auto mt-12 max-w-[1040px] sm:mt-16"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.22, ease: SMOOTH_EASE }}
              style={{
                rotateX: dashboardRotateX,
                scale: dashboardScale,
                y: dashboardTranslateY,
                transformOrigin: "50% 30%",
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}
              className={cn(
                "blueprint-tour-bezel relative rounded-[24px] border p-2.5 backdrop-blur-md sm:rounded-[28px] sm:p-3",
                tokens.frameBezel,
              )}
            >
              <motion.div
                aria-hidden="true"
                style={{ opacity: bezelSheenOpacity }}
                className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"
              />

              <div
                className={cn(
                  "blueprint-tour-frame relative w-full overflow-hidden rounded-[17px] border sm:rounded-[19px]",
                  tokens.frameInner,
                )}
              >
                {dashboardImageUrl && !imgError ? (
                  <img
                    src={dashboardImageUrl}
                    alt={dashboardImageAlt}
                    loading="eager"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <ProductTour brandName={brandName} />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {showTrustedBy ? (
        <div
          className={cn(
            "relative z-20 w-full py-14 sm:py-16",
            tokens.trustedSection,
          )}
        >
          <div className="mx-auto max-w-[780px] px-4 text-center sm:px-6">
            <p
              className={cn(
                "text-[14px] font-medium tracking-[-0.01em] tabular-nums",
                tokens.trustedCaption,
              )}
            >
              {trustedByText}
            </p>

            <div className="relative mt-6 overflow-hidden">
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-y-0 left-0 z-10 w-24 sm:w-32",
                  tokens.marqueeFadeLeft,
                )}
              />
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-y-0 right-0 z-10 w-24 sm:w-32",
                  tokens.marqueeFadeRight,
                )}
              />

              <div
                className={cn(
                  "flex w-max items-center gap-10 sm:gap-12",
                  `skyline-marquee-track-${uid}`,
                  tokens.partnerText,
                )}
              >
                {repeatedPartners.map((partner, idx) => (
                  <div
                    key={`${partner.name}-${idx}`}
                    className="flex shrink-0 items-center select-none opacity-90 transition-opacity duration-200 hover:opacity-100"
                  >
                    <PartnerWordmark
                      partner={partner}
                      monoBadgeTextClass={tokens.monoBadgeText}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
});

SkylineFreelanceHero.displayName = "SkylineFreelanceHero";

export { SkylineFreelanceHero as component, SkylineFreelanceHero as Component };
export default SkylineFreelanceHero;
