import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f1eef9",
          padding: 16,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#c6ff3d",
            border: "8px solid #15131c",
            borderRadius: 36,
            boxShadow: "8px 8px 0px #15131c",
            color: "#15131c",
            fontSize: 76,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            fontFamily: "sans-serif",
          }}
        >
          GB
        </div>
      </div>
    ),
    { ...size }
  );
}
