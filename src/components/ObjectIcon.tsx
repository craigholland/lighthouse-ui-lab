import {
  UserRound,
  Group,
  GitBranch,
  ShieldCheck,
  CirclePlay,
  CircleStop,
  SquareActivity,
} from "lucide-react";
import type { ObjectKind } from "../data/design";

const icons = {
  role: UserRound,
  group: Group,
  activity: SquareActivity,
  decision: GitBranch,
  approval: ShieldCheck,
  start: CirclePlay,
  end: CircleStop,
};
export function ObjectIcon({
  kind,
  size = 18,
}: {
  kind: ObjectKind;
  size?: number;
}) {
  const Icon = icons[kind];
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}
