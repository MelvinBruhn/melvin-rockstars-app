import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #fff7d6 0%, #ffffff 48%, #ebebff 100%)",
          color: "#0a0a14",
          fontFamily: "Arial, Helvetica, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 80,
            width: 260,
            height: 260,
            border: "6px dashed rgba(0,0,164,0.15)",
            borderRadius: 999,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              background: "#0000a4",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 900,
              position: "relative",
            }}
          >
            M
            <div
              style={{
                position: "absolute",
                width: 16,
                height: 16,
                right: 8,
                bottom: 10,
                background: "#ffc500",
                borderRadius: 999,
              }}
            />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#0000a4" }}>
            Melvin Bruhn voor bol.
          </div>
        </div>

        <div style={{ maxWidth: 860, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              width: 450,
              padding: "10px 18px",
              background: "#ebebff",
              borderRadius: 999,
              color: "#0000a4",
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: 1,
              textTransform: "uppercase",
              marginBottom: 28,
            }}
          >
            Product Manager AI Efficiency
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 0.98, fontWeight: 900, letterSpacing: -3 }}>
            <div>Workflow first.</div>
            <div>Outcomes second.</div>
          </div>
          <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, color: "#5b5b6e" }}>
            Speculative case: catalog quality, guardrails and measurable outcomes.
          </div>
        </div>

        <div style={{ display: "flex", gap: 18, fontSize: 24, fontWeight: 800, color: "#0000a4" }}>
          <span>30-day plan</span>
          <span>·</span>
          <span>AI guardrails</span>
          <span>·</span>
          <span>Outcome metrics</span>
        </div>
      </div>
    ),
    size
  );
}
