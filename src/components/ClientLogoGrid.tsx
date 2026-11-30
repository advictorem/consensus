import Image from "next/image";
import type { ClientLogo } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

/**
 * Two rows of flat white marks that drift past each other: the top row moves
 * left, the bottom row right, at different speeds so the two never line up.
 * Each row holds its logos twice and the track travels exactly -50%, which is
 * what makes the loop seamless.
 *
 * Vertical offsets and per-logo widths alternate on a repeating pattern so the
 * rows read as masonry rather than a ruled grid. Logos without a sourced white
 * asset render as a type-set name (clearly a placeholder; see HANDOFF.md).
 */

// Repeating rhythm, in px / px. Index-based so it's stable between renders.
const OFFSETS = [0, 18, -14, 9, -20, 13, -6, 17, -11, 5];
const WIDTHS = [205, 160, 230, 175, 215, 155, 200, 225, 170, 190];

function LogoCell({ logo, i, pending, duplicate = false }: { logo: ClientLogo; i: number; pending: string; duplicate?: boolean }) {
  const w = WIDTHS[i % WIDTHS.length];
  return (
    <li
      className="logo-cell flex shrink-0 items-center justify-center px-6 lg:px-10"
      style={{ width: `${w}px`, transform: `translateY(${OFFSETS[i % OFFSETS.length]}px)` }}
      aria-hidden={duplicate || undefined}
    >
      {logo.src ? (
        <Image
          src={logo.src}
          alt={logo.name}
          width={logo.width ?? 160}
          height={logo.height ?? 64}
          className="h-auto max-h-14 w-full object-contain md:max-h-16"
          unoptimized
        />
      ) : (
        <span
          className="display-light text-center text-[0.95rem] leading-tight text-white md:text-[1.05rem]"
          title={`${logo.name} — ${pending}`}
          data-placeholder="logo"
        >
          {logo.name}
        </span>
      )}
    </li>
  );
}

function Row({
  logos,
  reverse = false,
  speed,
  label,
  pending,
}: {
  logos: ClientLogo[];
  reverse?: boolean;
  speed: string;
  label: string;
  pending: string;
}) {
  return (
    <div className="logo-row relative overflow-hidden py-9">
      <ul
        className={`logo-marquee${reverse ? " logo-marquee--reverse" : ""}`}
        style={{ ["--marquee-speed" as string]: speed }}
        role="list"
        aria-label={label}
      >
        {logos.map((l, i) => (
          <LogoCell key={l.name} logo={l} i={i} pending={pending} />
        ))}
        {/* Duplicate set: the loop's second half. Hidden from assistive tech. */}
        {logos.map((l, i) => (
          <LogoCell key={`${l.name}-dup`} logo={l} i={i} pending={pending} duplicate />
        ))}
      </ul>
    </div>
  );
}

export default function ClientLogoGrid({ logos, locale }: { logos: ClientLogo[]; locale: Locale }) {
  const ui = getUI(locale);
  const half = Math.ceil(logos.length / 2);
  const top = logos.slice(0, half);
  const bottom = logos.slice(half);

  return (
    <div className="logo-marquee-wrap relative" data-reveal>
      <Row logos={top} speed="78s" label={ui.common.selectedClients} pending={ui.common.logoPending} />
      <Row logos={bottom} reverse speed="96s" label={ui.common.selectedClients} pending={ui.common.logoPending} />
    </div>
  );
}
