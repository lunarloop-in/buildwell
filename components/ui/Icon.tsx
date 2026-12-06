import {
  BadgeCheck,
  CalendarCheck,
  ClipboardCheck,
  FileCheck2,
  HardHat,
  KeyRound,
  Layers,
  LayoutPanelLeft,
  Leaf,
  PencilRuler,
  Receipt,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
  type LucideProps,
} from "lucide-react";

const icons = {
  BadgeCheck,
  CalendarCheck,
  ClipboardCheck,
  FileCheck2,
  HardHat,
  KeyRound,
  Layers,
  LayoutPanelLeft,
  Leaf,
  PencilRuler,
  Receipt,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
};

export type IconName = keyof typeof icons;

/** Renders a lucide icon by name, so content files can stay plain data. */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name as IconName] ?? BadgeCheck;
  return <Cmp aria-hidden="true" strokeWidth={1.75} {...props} />;
}
