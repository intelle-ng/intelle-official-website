import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Database,
  FileSearch,
  Handshake,
  House,
  KeyRound,
  Landmark,
  MapPinned,
  MonitorCheck,
  Ruler,
  Scale,
  ShieldCheck,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

const icons = {
  badge: BadgeCheck,
  building: Building2,
  clipboard: ClipboardCheck,
  database: Database,
  fileSearch: FileSearch,
  handshake: Handshake,
  house: House,
  key: KeyRound,
  landmark: Landmark,
  map: MapPinned,
  monitor: MonitorCheck,
  ruler: Ruler,
  scale: Scale,
  shield: ShieldCheck,
  trophy: Trophy,
  users: Users,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

type Props = {
  name: IconName;
  className?: string;
};

/** Brand icon in the deck's style: a red line icon inside a pale disc. */
export function IconBadge({ name, className = "" }: Props) {
  const Glyph = icons[name];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-brand bg-cloud text-brand ${className}`}
    >
      <Glyph className="size-6" strokeWidth={1.6} />
    </span>
  );
}
