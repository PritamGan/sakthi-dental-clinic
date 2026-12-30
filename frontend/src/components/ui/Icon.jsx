import {
  Accessibility,
  Activity,
  Anchor,
  Baby,
  Braces,
  Bus,
  Car,
  CircleCheck,
  CircleMinus,
  Clock,
  Eye,
  Gem,
  Heart,
  Layers,
  Link,
  MapPin,
  Scissors,
  ShieldAlert,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  Target,
  Zap,
} from 'lucide-react';

// Lets data files reference icons by name (e.g. icon: 'sparkles').
const ICONS = {
  accessibility: Accessibility,
  activity: Activity,
  anchor: Anchor,
  baby: Baby,
  braces: Braces,
  bus: Bus,
  car: Car,
  circleCheck: CircleCheck,
  circleMinus: CircleMinus,
  clock: Clock,
  eye: Eye,
  gem: Gem,
  heart: Heart,
  layers: Layers,
  link: Link,
  mapPin: MapPin,
  scissors: Scissors,
  shieldAlert: ShieldAlert,
  sliders: SlidersHorizontal,
  smile: Smile,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  sun: Sun,
  target: Target,
  zap: Zap,
};

export default function Icon({ name, className = 'size-5' }) {
  const IconComponent = ICONS[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} aria-hidden="true" />;
}
