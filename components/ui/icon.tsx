import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Banknote,
  BedDouble,
  Bell,
  Bike,
  Building2,
  Calculator,
  CalendarCheck,
  Camera,
  Car,
  CarFront,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileBadge,
  FileCheck,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Home,
  Images,
  Leaf,
  type LucideIcon,
  Mail,
  MapPin,
  Maximize,
  Menu,
  MessageCircle,
  Music2,
  Phone,
  PhoneCall,
  Play,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trees,
  Users,
  Video,
  Waves,
  X,
  Zap,
} from "lucide-react";

/**
 * Curated icon registry. Content configs reference icons by string key
 * (e.g. "shield-check") so non-developers can edit content without
 * touching component code. Add new entries here as needed.
 */
const iconMap = {
  leaf: Leaf,
  "message-circle": MessageCircle,
  "calendar-check": CalendarCheck,
  "map-pin": MapPin,
  "file-badge": FileBadge,
  "file-check": FileCheck,
  "shield-check": ShieldCheck,
  "graduation-cap": GraduationCap,
  "car-front": CarFront,
  "heart-pulse": HeartPulse,
  home: Home,
  images: Images,
  "shopping-bag": ShoppingBag,
  star: Star,
  "badge-check": BadgeCheck,
  "bed-double": BedDouble,
  "building-2": Building2,
  calculator: Calculator,
  "heart-handshake": HeartHandshake,
  banknote: Banknote,
  "phone-call": PhoneCall,
  phone: Phone,
  mail: Mail,
  menu: Menu,
  clock: Clock,
  instagram: Camera,
  facebook: Users,
  youtube: Play,
  "music-2": Music2,
  send: Send,
  bell: Bell,
  x: X,
  plus: Plus,
  "arrow-right": ArrowRight,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  "check-circle": CheckCircle,
  maximize: Maximize,
  "chevron-down": ChevronDown,
  video: Video,
  trees: Trees,
  bike: Bike,
  baby: Baby,
  waves: Waves,
  car: Car,
  zap: Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

export function isIconName(value: string): value is IconName {
  return value in iconMap;
}

export interface IconProps extends React.ComponentProps<LucideIcon> {
  name: IconName;
}

export function Icon({
  name,
  className,
  ...props
}: IconProps): React.ReactElement {
  const Cmp = iconMap[name];
  if (!Cmp) {
    return <span aria-hidden="true" className={className} />;
  }
  return <Cmp className={className} {...props} />;
}
