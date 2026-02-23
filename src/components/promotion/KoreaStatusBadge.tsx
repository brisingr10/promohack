import { KoreaStatus } from "@/types/promotion";

interface KoreaStatusBadgeProps {
  status: KoreaStatus;
  note?: string;
  size?: "sm" | "md";
}

/*
 * Signature element: Korea-status is what makes PromoHack unique.
 * Uses a red–blue dot pairing inspired by the Taegeuk (태극),
 * not as decoration, but as a functional signal:
 *   available   → solid blue dot  (trust, go)
 *   conditional → amber dot       (caution)
 *   unavailable → muted dot       (stop, faded)
 *
 * The badge itself uses warm tints from the paper palette,
 * staying cohesive with the "trusted guide" surface direction.
 */
const statusConfig: Record<
  KoreaStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  available: {
    label: "한국 이용 가능",
    dotClass: "bg-[oklch(0.50_0.16_255)]",       // trust-blue dot
    badgeClass:
      "bg-[oklch(0.96_0.02_255)] text-[oklch(0.32_0.10_255)] border-[oklch(0.90_0.04_255)]",
  },
  conditional: {
    label: "조건부 가능",
    dotClass: "bg-[oklch(0.70_0.16_70)]",         // warm amber dot
    badgeClass:
      "bg-[oklch(0.97_0.02_75)] text-[oklch(0.42_0.10_55)] border-[oklch(0.91_0.04_75)]",
  },
  unavailable: {
    label: "이용 불가",
    dotClass: "bg-[oklch(0.58_0.18_25)]",         // muted rose dot
    badgeClass:
      "bg-[oklch(0.97_0.01_25)] text-[oklch(0.48_0.08_25)] border-[oklch(0.92_0.03_25)]",
  },
};

export function KoreaStatusBadge({ status, size = "md" }: KoreaStatusBadgeProps) {
  const config = statusConfig[status];
  const isSmall = size === "sm";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap ${
        config.badgeClass
      } ${
        isSmall ? "text-[10px] px-1.5 py-0.5" : "text-[11px] px-2.5 py-1"
      }`}
    >
      <span
        className={`shrink-0 rounded-full ${config.dotClass} ${
          isSmall ? "h-1.5 w-1.5" : "h-2 w-2"
        }`}
        aria-hidden="true"
      />
      {config.label}
    </span>
  );
}
