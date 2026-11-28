export type BioId = "tissue" | "mushroom" | "oil" | "nano";

export type ObjectMotionState =
  | "idle"
  | "hovered"
  | "dragging"
  | "snapping"
  | "completed";

export type BioCapability = {
  id: BioId;
  name: string;
  shortLabel: string;
  annotation: string;
  description: string;
  angle: number;
  keyboardHint: string;
};

export const BIO_CAPABILITIES: BioCapability[] = [
  {
    id: "tissue",
    name: "Plant tissue culture",
    shortLabel: "PLANT TISSUE CULTURE",
    annotation: "ex vitro / 01",
    description:
      "Sterile micropropagation of selected plant lines with visible rooting and consistent clonal material for research and formulation.",
    angle: 180,
    keyboardHint: "Select plant tissue culture and send it to the laboratory target.",
  },
  {
    id: "mushroom",
    name: "Mushroom cultivation",
    shortLabel: "MUSHROOM CULTIVATION",
    annotation: "mycelia / 02",
    description:
      "Controlled fruiting of gourmet and functional fungi on prepared substrate, from spawn run through harvest.",
    angle: 270,
    keyboardHint: "Select mushroom cultivation and send it to the laboratory target.",
  },
  {
    id: "oil",
    name: "Botanical oils",
    shortLabel: "BOTANICAL OILS",
    annotation: "oleum / 03",
    description:
      "Small-batch botanical oils captured from cultured and cultivated plant material for fragrance, nutrition, and industrial use.",
    angle: 0,
    keyboardHint: "Select botanical oils and send it to the laboratory target.",
  },
  {
    id: "nano",
    name: "Nano gel + extracts",
    shortLabel: "NANO GEL + EXTRACTS",
    annotation: "colloid / 04",
    description:
      "Fine extraction and nano-gel carriers that stabilize plant and fungal compounds for even dispersion in finished materials.",
    angle: 90,
    keyboardHint: "Select nano gel extracts and send it to the laboratory target.",
  },
];

export const PROCESS_STEPS = [
  "SELECT",
  "CULTURE",
  "CULTIVATE",
  "EXTRACT",
  "REFINE",
  "APPLY",
] as const;

export const CAPABILITY_BLOCKS = [
  {
    id: "tissue" as const,
    name: "Plant tissue culture",
    copy: "Sterile micropropagation of selected plant lines, with visible rooting and clonal material prepared for formulation.",
  },
  {
    id: "mushroom" as const,
    name: "Mushroom cultivation",
    copy: "Controlled fruiting of gourmet and functional fungi on prepared substrate, from spawn run through harvest.",
  },
  {
    id: "nano" as const,
    name: "Nano gel technology",
    copy: "Colloidal gels that hold botanical fractions in a stable matrix for even dispersion in finished materials.",
  },
  {
    id: "oil" as const,
    name: "Value compound extraction",
    copy: "Measured extraction of oils and purified plant metabolites under documented laboratory conditions.",
  },
];

export const PRODUCTS = [
  {
    name: "Botanical oils",
    copy: "Pressed and distilled oils from cultured botanicals, intended for formulation partners.",
  },
  {
    name: "Functional powders",
    copy: "Dried, milled plant and fungal biomass for food, beverage, and material applications.",
  },
  {
    name: "Mushroom extracts",
    copy: "Aqueous and ethanol extracts standardized by batch, not by medical claim.",
  },
  {
    name: "Nano gel formulations",
    copy: "Water-dispersible gels designed to carry botanical fractions uniformly.",
  },
  {
    name: "Purified active compounds",
    copy: "Isolated plant metabolites produced under controlled laboratory conditions.",
  },
];
