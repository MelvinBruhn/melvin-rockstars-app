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
          background: "#0000a4",
          borderRadius: 32,
          position: "relative",
          color: "white",
          fontSize: 64,
          fontWeight: 900,
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        M
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: 999,
            background: "#ffc500",
            position: "absolute",
            right: 18,
            bottom: 20,
          }}
        />
      </div>
    ),
    size
  );
}
