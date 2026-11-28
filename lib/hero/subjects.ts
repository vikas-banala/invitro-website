export type SubjectSlug = "tissue" | "mushroom" | "nanogel" | "oil";
export const SLUGS: SubjectSlug[] = ["nanogel", "oil", "mushroom", "tissue"];
export interface Subject {
  slug: SubjectSlug; title: string; copy: string;
  labels: { text: string; rate: number; direction: string; endX: number; endY: number }[];
  shapeIndex?: number;
}
export const SUBJECTS: Record<SubjectSlug, Subject> = {
  tissue: {
    slug: "tissue", title: "Plant Tissue Culture",
    copy: "Micropropagation protocols, meristem culture, and sterile environments for high-yield clone production.",
    labels: [
      { text: "explantum", rate: 100, direction: "left-top", endX: 245, endY: 165 },
      { text: "callus", rate: 40, direction: "left-bottom", endX: 285, endY: 385 },
      { text: "meristema", rate: 150, direction: "right-bottom", endX: 450, endY: 305 },
      { text: "medium radicis", rate: 60, direction: "right-top", endX: 440, endY: 230 }
    ], shapeIndex: 0
  },
  mushroom: {
    slug: "mushroom", title: "Mushroom Cultivation",
    copy: "Substrate formulations, spawn, sterilisation systems and climate control for commercial mushroom farms.",
    labels: [
      { text: "mycelium", rate: 100, direction: "left-top", endX: 245, endY: 165 },
      { text: "pileus", rate: 40, direction: "left-bottom", endX: 285, endY: 385 },
      { text: "stipes", rate: 150, direction: "right-bottom", endX: 450, endY: 305 },
      { text: "substratum", rate: 60, direction: "right-top", endX: 440, endY: 230 }
    ], shapeIndex: 0
  },
  nanogel: {
    slug: "nanogel", title: "Nano Gel",
    copy: "Targeted delivery systems and structured biopolymer matrices for sustained nutrient release.",
    labels: [
      { text: "nanoparticula", rate: 100, direction: "left-top", endX: 245, endY: 165 },
      { text: "matrix gelis", rate: 40, direction: "left-bottom", endX: 285, endY: 385 },
      { text: "vinculum", rate: 150, direction: "right-bottom", endX: 450, endY: 305 },
      { text: "diffusio", rate: 60, direction: "right-top", endX: 440, endY: 230 }
    ], shapeIndex: 0
  },
  oil: {
    slug: "oil", title: "Essential Oil",
    copy: "Advanced distillation and extraction technologies preserving delicate volatile compounds.",
    labels: [
      { text: "glandula olei", rate: 100, direction: "left-top", endX: 245, endY: 165 },
      { text: "terpenum", rate: 40, direction: "left-bottom", endX: 285, endY: 385 },
      { text: "distillatio", rate: 150, direction: "right-bottom", endX: 450, endY: 305 },
      { text: "aroma", rate: 60, direction: "right-top", endX: 440, endY: 230 }
    ], shapeIndex: 0
  }
};
