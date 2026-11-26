import { ImageResponse } from "next/og";

export const alt = "Weraphat Pankab — Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#faf9f7",
          color: "#1c1b1a",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#6b6661",
          }}
        >
          Portfolio — Vol. 01
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.1,
            marginTop: 24,
          }}
        >
          Weraphat Pankab
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#6b6661",
            marginTop: 28,
          }}
        >
          Full Stack Developer
        </div>
      </div>
    ),
    size,
  );
}
