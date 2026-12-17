import {
  Activity,
  Ambulance,
  Baby,
  FlaskConical,
  Heart,
  Home,
  Pill,
  ScanLine,
  Stethoscope,
  Syringe,
  Video,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<Service["icon"], LucideIcon> = {
  heart: Heart,
  baby: Baby,
  stethoscope: Stethoscope,
  syringe: Syringe,
  flask: FlaskConical,
  scan: ScanLine,
  ambulance: Ambulance,
  home: Home,
  video: Video,
  pill: Pill,
};

const COLOR_MAP: Record<Service["color"], string> = {
  primary: "bg-primary-soft text-primary",
  "cat-blue": "bg-[color:var(--cat-blue)]/12 text-[color:var(--cat-blue)]",
  "cat-teal": "bg-[color:var(--cat-teal)]/12 text-[color:var(--cat-teal)]",
  "cat-pink": "bg-[color:var(--cat-pink)]/12 text-[color:var(--cat-pink)]",
  "cat-violet": "bg-[color:var(--cat-violet)]/12 text-[color:var(--cat-violet)]",
  "cat-orange": "bg-[color:var(--cat-orange)]/12 text-[color:var(--cat-orange)]",
  "cat-green": "bg-[color:var(--cat-green)]/12 text-[color:var(--cat-green)]",
  "cat-indigo": "bg-[color:var(--cat-indigo)]/12 text-[color:var(--cat-indigo)]",
};

export function ServiceIcon({
  icon,
  color,
  size = "md",
}: {
  icon: Service["icon"];
  color: Service["color"];
  size?: "sm" | "md" | "lg";
}) {
  const Icon = ICON_MAP[icon] ?? Activity;
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl",
        COLOR_MAP[color],
        size === "sm" && "h-9 w-9",
        size === "md" && "h-12 w-12",
        size === "lg" && "h-14 w-14"
      )}
    >
      <Icon
        className={cn(
          size === "sm" && "h-4 w-4",
          size === "md" && "h-6 w-6",
          size === "lg" && "h-7 w-7"
        )}
        strokeWidth={2}
      />
    </span>
  );
}
