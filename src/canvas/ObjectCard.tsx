import type { CSSProperties } from "react";
import type { NodeProps } from "@grafloria/react";
import { ObjectIcon } from "../components/ObjectIcon";
import { catalog, type ObjectData } from "../data/design";

export function ObjectCard({ id, data, selected }: NodeProps<ObjectData>) {
  return (
    <article
      data-object-id={id}
      className={`object-card ${selected ? "selected" : ""}`}
      style={{ "--object-accent": data.color } as CSSProperties}
    >
      <div className="object-type">
        <ObjectIcon kind={data.kind} size={16} />
        <span>{catalog[data.kind].name}</span>
      </div>
      <strong>{data.name || "Untitled object"}</strong>
      <p>{data.description || "Add a description in Properties."}</p>
      <div className="port-labels">
        <span>{data.kind !== "start" && "IN"}</span>
        <span>{data.kind !== "end" && "OUT"}</span>
      </div>
    </article>
  );
}
