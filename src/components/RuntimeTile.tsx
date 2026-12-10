import { useRef, useState } from "react";
import { Bot } from "lucide-react";
import type { Agent, SeatFunction } from "../data/organization";

/** Palette placement uses pointer capture so dropping onto HTML card lanes is reliable. */
export function RuntimeTile({
  agent,
  onAdd,
  onPlace,
}: {
  agent: Agent;
  onAdd: () => void;
  onPlace: (nodeId: string, fn: SeatFunction, agent: Agent) => void;
}) {
  const press = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  return (
    <>
      <button
        className="library-object runtime-provider"
        aria-label={`Add ${agent} Runtime`}
        draggable={false}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          press.current = { x: e.clientX, y: e.clientY };
          suppressClick.current = false;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (
            press.current &&
            Math.hypot(
              e.clientX - press.current.x,
              e.clientY - press.current.y,
            ) > 8
          ) {
            suppressClick.current = true;
            setDrag({ x: e.clientX, y: e.clientY });
          }
        }}
        onPointerUp={(e) => {
          const moved = suppressClick.current;
          press.current = null;
          setDrag(null);
          if (moved) {
            const target = document.elementFromPoint(e.clientX, e.clientY);
            const lane = target?.closest<HTMLElement>("[data-lane]");
            const card = lane?.closest<HTMLElement>("[data-org-id]");
            if (lane && card)
              onPlace(
                card.dataset.orgId!,
                lane.dataset.lane as SeatFunction,
                agent,
              );
            setTimeout(() => {
              suppressClick.current = false;
            }, 0);
          }
        }}
        onPointerCancel={() => {
          press.current = null;
          setDrag(null);
        }}
        onClick={() => {
          if (!suppressClick.current) onAdd();
        }}
      >
        <span
          className={`agent-mark agent-${agent.toLowerCase().replace(/ /g, "-")}`}
        >
          <Bot size={19} />
        </span>
        <span>
          <strong>{agent}</strong>
          <small>Drag to a lane, or click to add</small>
        </span>
      </button>
      {drag && (
        <span
          className="runtime-drag-preview"
          style={{ left: drag.x + 14, top: drag.y + 14 }}
        >
          {agent} Runtime · drop into a lane
        </span>
      )}
    </>
  );
}
