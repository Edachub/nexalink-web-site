import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "NexaLink ERP - one system for the whole factory";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link-preview card (WhatsApp, LinkedIn, ...), drawn at build time. */
export default function OpengraphImage() {
  const steps = ["Enquiry", "Quote", "Order", "BOM", "Purchase", "Receipt", "Job card", "Inspection", "Dispatch", "Invoice"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0d1015",
          backgroundImage: "radial-gradient(circle at 85% 10%, rgba(255,91,31,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(47,107,255,0.30), transparent 45%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "#ff5b1f", display: "flex" }} />
          <div style={{ fontSize: 30, letterSpacing: 4, color: "rgba(255,255,255,0.7)" }}>EDAC MULTITECH</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            NexaLink<span style={{ color: "#ff5b1f" }}>.</span>
          </div>
          <div style={{ fontSize: 44, marginTop: 20, color: "rgba(255,255,255,0.85)" }}>One system for the whole factory.</div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {steps.map((s) => (
            <div key={s} style={{ fontSize: 22, padding: "8px 16px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.8)" }}>
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
