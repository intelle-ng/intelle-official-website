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

/** The line icon for a name, for components that frame icons their own way. */
export function iconFor(name: IconName): LucideIcon {
  return icons[name];
}
