import {
  BrainCircuit,
  Building2,
  Clock,
  CodeXml,
  GraduationCap,
  House,
  LayoutDashboard,
  LifeBuoy,
  LineChart,
  Rocket,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stethoscope,
  Trophy,
  Truck,
  Users,
  UtensilsCrossed,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/**
 * String-keyed icon registry so server components can pass an icon *name*
 * (serialisable) to client components instead of a component reference.
 */
export const ICONS = {
  "custom-software": CodeXml,
  "web-mobile": Smartphone,
  "crm-erp": LineChart,
  "business-management": Building2,
  "ai-digital": BrainCircuit,
  retail: ShoppingBag,
  restaurants: UtensilsCrossed,
  healthcare: Stethoscope,
  education: GraduationCap,
  logistics: Truck,
  "real-estate": House,
  wallet: Wallet,
  lifebuoy: LifeBuoy,
  clock: Clock,
  users: Users,
  dashboard: LayoutDashboard,
  innovation: Sparkles,
  progress: Rocket,
  success: Trophy,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICONS;

export function getIcon(key: string | undefined): LucideIcon {
  return (key && ICONS[key as IconKey]) || Sparkles;
}
