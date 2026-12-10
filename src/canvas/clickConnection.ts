import type { DiagramInstance } from "@grafloria/react";
import type { PortModel } from "@grafloria/engine";

/** A short click keeps the native connection interaction alive after mouseup. */
export function bindClickConnection(
  api: DiagramInstance,
  report: (active: boolean) => void,
) {
  const host = api.container;
  const engine = api.getEngine();
  let pressed: { port: PortModel; x: number; y: number } | null = null;
  let armed = false;
  let swallowUp = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const world = (e: MouseEvent) =>
    api.viewport.clientToWorld(
      e.clientX,
      e.clientY,
      host.getBoundingClientRect(),
    );
  const hit = (e: MouseEvent) =>
    api
      .getModel()
      .findNearestPort(world(e), { radius: 12 / api.viewport.getZoom() })?.port;
  const cancel = () => {
    clearTimeout(timer);
    armed = false;
    pressed = null;
    api.interaction.cancelConnection(engine);
    report(false);
    api.render();
  };
  const down = (e: MouseEvent) => {
    if (e.button !== 0) return;
    const port = hit(e);
    if (armed) {
      if (port?.type === "input") {
        e.preventDefault();
        e.stopImmediatePropagation();
        const point = world(e);
        const connection = engine.getConnectionStateManager();
        connection.updateConnection(point, port);
        connection.completeConnection(port);
        api.interaction.cancelConnection(engine);
        armed = false;
        swallowUp = true;
        report(false);
        api.render();
        return;
      }
      cancel();
    }
    pressed =
      port?.type === "output" ? { port, x: e.clientX, y: e.clientY } : null;
  };
  const up = (e: MouseEvent) => {
    if (swallowUp) {
      e.stopImmediatePropagation();
      swallowUp = false;
      return;
    }
    const press = pressed;
    pressed = null;
    if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 4) {
      // The native binder treats a short press as selection. Resume after it returns.
      timer = setTimeout(() => {
        const point = world(e);
        api.interaction.startConnection(press.port, point.x, point.y, engine);
        armed = true;
        report(true);
        api.render();
      }, 0);
    }
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "Escape") cancel();
  };
  const outside = (e: PointerEvent) => {
    if (!host.contains(e.target as Node)) cancel();
  };
  host.addEventListener("pointerdown", down, true);
  host.addEventListener("pointerup", up, true);
  document.addEventListener("keydown", key);
  document.addEventListener("pointerdown", outside);
  host.addEventListener("pointercancel", cancel);
  return () => {
    clearTimeout(timer);
    host.removeEventListener("pointerdown", down, true);
    host.removeEventListener("pointerup", up, true);
    document.removeEventListener("keydown", key);
    document.removeEventListener("pointerdown", outside);
    host.removeEventListener("pointercancel", cancel);
  };
}
