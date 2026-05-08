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
          background: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
          position: "relative",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="320"
          height="320"
          viewBox="0 0 100 100"
          style={{ position: "absolute", right: 60, top: 60, opacity: 0.18 }}
        >
          <path
            d="M50 6l11.2 30 31.8 1.4-25 19.6L77.4 88 50 70 22.6 88 31 57l-25-19.6 31.8-1.4z"
            fill="#ffe000"
          />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#ffe000",
              color: "#0a0a0a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 900,
              position: "relative",
              letterSpacing: -2,
            }}
          >
            M
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 100 100"
              style={{ position: "absolute", right: 6, bottom: 6 }}
            >
              <path
                d="M50 6l11.2 30 31.8 1.4-25 19.6L77.4 88 50 70 22.6 88 31 57l-25-19.6 31.8-1.4z"
                fill="#0a0a0a"
              />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 800, color: "#ffe000" }}>
            Melvin Bruhn voor Team Rockstars IT.
          </div>
        </div>

        <div style={{ maxWidth: 920, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              background: "#ffe000",
              borderRadius: 999,
              color: "#0a0a0a",
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: 1,
              textTransform: "uppercase",
              marginBottom: 28,
              alignSelf: "flex-start",
            }}
          >
            AI Consultant
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              lineHeight: 0.98,
              fontWeight: 900,
              letterSpacing: -3,
            }}
          >
            <div style={{ display: "flex" }}>Van losse pilots</div>
            <div style={{ display: "flex", gap: 14 }}>
              <span>naar</span>
              <span style={{ color: "#ffe000" }}>één roadmap.</span>
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, lineHeight: 1.35, color: "#bdbdbd" }}>
            Speculatieve case: AI use-case funnel, build/buy en adoptie ingebakken vanaf dag 1.
          </div>
        </div>

        <div style={{ display: "flex", gap: 18, fontSize: 24, fontWeight: 800, color: "#ffe000" }}>
          <span>30-dagen plan</span>
          <span>·</span>
          <span>Copilot vs. maatwerk</span>
          <span>·</span>
          <span>Governance &amp; adoptie</span>
        </div>
      </div>
    ),
    size
  );
}
