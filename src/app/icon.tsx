import { ImageResponse } from "next/og";

export const size = {
  width: 128,
  height: 128,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffe000",
          borderRadius: 28,
          position: "relative",
          color: "#0a0a0a",
          fontSize: 72,
          fontWeight: 900,
          fontFamily: "Arial, Helvetica, sans-serif",
          letterSpacing: -3,
        }}
      >
        M
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="34"
          height="34"
          viewBox="0 0 100 100"
          style={{ position: "absolute", right: 12, bottom: 12 }}
        >
          <path
            d="M50 6l11.2 30 31.8 1.4-25 19.6L77.4 88 50 70 22.6 88 31 57l-25-19.6 31.8-1.4z"
            fill="#0a0a0a"
          />
        </svg>
      </div>
    ),
    size
  );
}
