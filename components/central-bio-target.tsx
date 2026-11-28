import type { BioId } from "@/lib/biology";
import { CenterBioDiagram } from "@/components/svg/center-bio-diagram";

type Props = {
  active: boolean;
  completedId?: BioId | null;
  completedLabel?: string;
};

export function CentralBioTarget({ active, completedId, completedLabel }: Props) {
  return (
    <div
      className={`bio-target${active ? " is-active" : ""}${completedId ? " is-filled" : ""}`}
      aria-hidden="true"
    >
      <span className="bio-target-ring" />
      <span className="bio-target-core" />
      {completedId ? (
        <div className="bio-target-diagram">
          <CenterBioDiagram id={completedId} />
          <span className="sr-only">{completedLabel}</span>
        </div>
      ) : (
        <span className="bio-target-hint">
          drag an object
          <strong>
            drag to
            <br />
            the center
          </strong>
        </span>
      )}
    </div>
  );
}
