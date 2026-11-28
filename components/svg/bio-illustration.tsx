import type { BioId } from "@/lib/biology";
import { MushroomIcon } from "@/components/svg/mushroom-icon";
import { NanoGelDropletIcon } from "@/components/svg/nano-gel-droplet-icon";
import { OilBottleIcon } from "@/components/svg/oil-bottle-icon";
import { TissueCultureIcon } from "@/components/svg/tissue-culture-icon";

const ICONS = {
  tissue: TissueCultureIcon,
  mushroom: MushroomIcon,
  oil: OilBottleIcon,
  nano: NanoGelDropletIcon,
} as const;

type Props = {
  active?: boolean;
  className?: string;
};

export function BioIllustration({
  id,
  active = false,
  className,
}: {
  id: BioId;
} & Props) {
  const Icon = ICONS[id];
  return <Icon className={`bio-illustration${active ? " is-active" : ""} ${className ?? ""}`} />;
}
