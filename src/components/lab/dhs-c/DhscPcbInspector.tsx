import { useMemo, useState } from "react";
import { ArrowUp, DownloadSimple } from "@phosphor-icons/react";
import { useLanguage } from "@/i18n/LanguageContext";
import pcbText from "./data/DHS-C-R2.kicad_pcb?raw";
import componentText from "./data/components.csv?raw";
import pinText from "./data/pins.csv?raw";
import powerPathSvg from "./data/power-path.svg?raw";
import routes from "./data/routes.json";
import { parts, padList } from "./engine/board.js";

type PartGroup = "all" | "relays" | "power" | "logic" | "headers";

interface DhscPcbInspectorProps {
  onFocusBoardIn3D: () => void;
}

export function DhscPcbInspector({ onFocusBoardIn3D }: DhscPcbInspectorProps) {
  const es = useLanguage().lang === "es";
  const [viewMode, setViewMode] = useState<"pcb" | "diagram">("pcb");
  const [layer, setLayer] = useState(0);
  const [group, setGroup] = useState<PartGroup>("all");
  const [inspectRef, setInspectRef] = useState("K1");

  const downloads = useMemo(() => {
    const pcbUrl = URL.createObjectURL(new Blob([pcbText], { type: "application/octet-stream" }));
    const compUrl = URL.createObjectURL(new Blob([componentText], { type: "text/csv" }));
    const pinUrl = URL.createObjectURL(new Blob([pinText], { type: "text/csv" }));
    const diagramUrl = URL.createObjectURL(new Blob([powerPathSvg], { type: "image/svg+xml" }));
    return { pcbUrl, compUrl, pinUrl, diagramUrl };
  }, []);

  const filteredParts = useMemo(() => {
    if (group === "all") return parts;
    return parts.filter((p) => {
      if (group === "relays") return p.type === "transfer" || p.type === "relay";
      if (group === "power") return ["charger", "buck", "fuse", "diode", "terminal"].includes(p.type);
      if (group === "logic") return ["nano", "dip", "array", "resistor", "ceramic", "cap", "led", "switch"].includes(p.type);
      return p.type === "header";
    });
  }, [group]);

  const selectedPart = parts.find((p) => p.ref === inspectRef) ?? parts[0];
  const nets = selectedPart ? selectedPart.pads.map((a) => a[0]) : [];
  const visibleTracks = routes.tracks.filter((t) => t.layer === layer);

  return (
    <section id="dhsc-pcb" className="dhsc-section">
      <div className="dhsc-section-head">
        <div>
          <p className="instrument-label">
            {es ? "HARDWARE PROPUESTO / CONTROLADOR R2" : "CUSTOM HARDWARE PROPOSAL / DHS-C R2"}
          </p>
          <h2>
            {es
              ? "Placa portadora de 4 capas (200 × 140 mm)"
              : "Four-layer carrier PCB (200 × 140 mm)"}
          </h2>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            {es
              ? "Reemplaza la placa cableada a mano con un Arduino Nano en zócalo, módulo ULN2803A, cargador solar, conversor buck de 5 V, relé de transferencia K1 y cinco relés con lazos externos de seguridad."
              : "Replaces the hand-wired micarta board with a socketed Nano, ULN2803A driver, pluggable solar charger and 5 V buck converter, DPDT bank transfer K1, and five fused load/interlock relays."}
          </p>
        </div>

        <div className="dhsc-pcb-actions">
          <button type="button" className="dhsc-inline-cta" onClick={onFocusBoardIn3D}>
            <ArrowUp size={15} />
            {es ? "Aislar placa en 3D" : "Focus PCB in 3D"}
          </button>
        </div>
      </div>

      <div className="dhsc-pcb-layout">
        <div className="dhsc-pcb-sidebar">
          <div className="dhsc-submodes" role="tablist" aria-label="Board inspection mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "pcb"}
              aria-pressed={viewMode === "pcb"}
              onClick={() => setViewMode("pcb")}
            >
              {es ? "Ruteo de cobre" : "Copper routing"}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "diagram"}
              aria-pressed={viewMode === "diagram"}
              onClick={() => setViewMode("diagram")}
            >
              {es ? "Diagrama de potencia" : "Power-path diagram"}
            </button>
          </div>

          {viewMode === "pcb" && (
            <>
              <div className="dhsc-chip-row" aria-label="Filter components">
                {(
                  [
                    ["all", es ? "Todos" : "All"],
                    ["relays", es ? "Relés" : "Relays"],
                    ["power", es ? "Potencia" : "Power"],
                    ["logic", es ? "Lógica" : "Logic"],
                    ["headers", es ? "Pines" : "Headers"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={group === id}
                    onClick={() => {
                      setGroup(id);
                      const first = parts.find((p) => {
                        if (id === "all") return true;
                        if (id === "relays") return p.type === "transfer" || p.type === "relay";
                        if (id === "power") return ["charger", "buck", "fuse", "diode", "terminal"].includes(p.type);
                        if (id === "logic") return ["nano", "dip", "array", "resistor", "ceramic", "cap", "led", "switch"].includes(p.type);
                        return p.type === "header";
                      });
                      if (first) setInspectRef(first.ref);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="dhsc-pcb-controls">
                <label>
                  <span>{es ? "Capa" : "Layer"}</span>
                  <select value={layer} onChange={(e) => setLayer(Number(e.target.value))}>
                    <option value={0}>{es ? "Cobre superior (F.Cu)" : "Front copper (F.Cu)"}</option>
                    <option value={2}>{es ? "Señales internas" : "Inner signals"}</option>
                    <option value={1}>{es ? "Cobre inferior (B.Cu)" : "Back copper (B.Cu)"}</option>
                  </select>
                </label>

                <label>
                  <span>{es ? "Componente" : "Component"}</span>
                  <select value={inspectRef} onChange={(e) => setInspectRef(e.target.value)}>
                    {filteredParts.map((p) => (
                      <option key={p.ref} value={p.ref}>
                        {p.ref} · {p.value}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {selectedPart && (
                <div className="dhsc-pin-card">
                  <div className="dhsc-pin-card-head">
                    <strong>
                      {selectedPart.ref} — {selectedPart.value}
                    </strong>
                    <span>{selectedPart.type}</span>
                  </div>
                  <div className="dhsc-pin-grid">
                    {selectedPart.pads.map(([net], idx) => (
                      <span key={idx}>
                        <b>{idx + 1}</b> {net}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          <div className="dhsc-downloads">
            <a href={downloads.pcbUrl} download="DHS-C-R2.kicad_pcb">
              <DownloadSimple size={15} /> KiCad (.kicad_pcb)
            </a>
            <a href={downloads.pinUrl} download="pins.csv">
              <DownloadSimple size={15} /> pins.csv
            </a>
            <a href={downloads.compUrl} download="components.csv">
              <DownloadSimple size={15} /> components.csv
            </a>
          </div>
        </div>

        <div className="dhsc-pcb-stage">
          {viewMode === "pcb" ? (
            <div className="dhsc-circuit">
              <svg
                className="dhsc-routes"
                viewBox="-1 -1 202 142"
                role="img"
                aria-label="Proposed PCB routing and components"
              >
                {visibleTracks.map((t, idx) => (
                  <path
                    key={idx}
                    d={`M${t.from.join(" ")} L${t.to.join(" ")}`}
                    stroke={nets.includes(t.net) ? "#ffd384" : "#43a294"}
                    strokeWidth={t.width}
                    strokeLinecap="round"
                  />
                ))}
                {parts.map((a) => (
                  <g
                    key={a.ref}
                    data-ref={a.ref}
                    style={{ cursor: "pointer" }}
                    onClick={() => setInspectRef(a.ref)}
                  >
                    <rect
                      x={a.x - a.w / 2}
                      y={a.y - a.h / 2}
                      width={a.w}
                      height={a.h}
                      fill={selectedPart === a ? "#19c0a8" : "#074943"}
                      fillOpacity={0.62}
                      stroke={selectedPart === a ? "#ffd384" : "#b3dcd5"}
                      strokeWidth={selectedPart === a ? 0.4 : 0.17}
                      rx={0.55}
                    />
                    <text x={a.x} y={a.y + 0.77} fill="white" textAnchor="middle" fontSize={2.3}>
                      {a.ref}
                    </text>
                  </g>
                ))}
                {[...padList, ...routes.vias].map((a, idx) => (
                  <circle
                    key={idx}
                    cx={a.x}
                    cy={a.y}
                    r={(a.diameter || 1) * 0.46}
                    fill={nets.includes(a.net) ? "#ffbf55" : "#c2d8d4"}
                    pointerEvents="none"
                  />
                ))}
              </svg>
              <p className="dhsc-circuit-hint">
                {es
                  ? "Hacé clic en cualquier huella del PCB para resaltar sus pistas y nodos en la capa activa."
                  : "Click any component footprint on the carrier to highlight its copper tracks, pads, and vias."}
              </p>
            </div>
          ) : (
            <a
              className="dhsc-diagram"
              href={downloads.diagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={downloads.diagramUrl}
                alt="R2 power paths and controller interfaces. Open full diagram."
              />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
