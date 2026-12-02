import { ImageResponse } from "next/og";
import { PERSONAL_DATA } from "@/lib/data";

export const alt = `${PERSONAL_DATA.profile.name} — ${PERSONAL_DATA.profile.title}`;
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
          background: "#f1eef9",
          padding: 56,
          fontFamily: "sans-serif",
          color: "#15131c",
        }}
      >
        {/* Top Row: Monogram + Location Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 68,
                height: 68,
                borderRadius: 18,
                background: "#c6ff3d",
                border: "4px solid #15131c",
                boxShadow: "5px 5px 0px #15131c",
                fontSize: 30,
                fontWeight: 900,
              }}
            >
              {PERSONAL_DATA.profile.initials}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 28, fontWeight: 800 }}>
                {PERSONAL_DATA.profile.name}
              </span>
              <span style={{ fontSize: 18, color: "rgba(21, 19, 28, 0.65)" }}>
                {PERSONAL_DATA.profile.tagline}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 999,
              border: "3px solid #15131c",
              background: "#8fd3ff",
              padding: "10px 22px",
              fontSize: 18,
              fontWeight: 700,
              boxShadow: "4px 4px 0px #15131c",
            }}
          >
            {PERSONAL_DATA.profile.location}
          </div>
        </div>

        {/* Center Main Card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            border: "4px solid #15131c",
            borderRadius: 28,
            padding: "36px 42px",
            boxShadow: "10px 10px 0px #15131c",
          }}
        >
          <span
            style={{
              fontSize: 48,
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            {PERSONAL_DATA.profile.title}
          </span>
          <span
            style={{
              marginTop: 18,
              fontSize: 22,
              lineHeight: 1.45,
              color: "rgba(21, 19, 28, 0.78)",
            }}
          >
            {PERSONAL_DATA.profile.shortSummary}
          </span>
        </div>

        {/* Bottom Stats Row */}
        <div style={{ display: "flex", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderRadius: 999,
              border: "3px solid #15131c",
              background: "#c6ff3d",
              padding: "10px 22px",
              fontSize: 18,
              fontWeight: 800,
              boxShadow: "4px 4px 0px #15131c",
            }}
          >
            2.5+ Yrs Experience
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderRadius: 999,
              border: "3px solid #15131c",
              background: "#9dffc7",
              padding: "10px 22px",
              fontSize: 18,
              fontWeight: 800,
              boxShadow: "4px 4px 0px #15131c",
            }}
          >
            6+ Production Apps
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderRadius: 999,
              border: "3px solid #15131c",
              background: "#ff8fc7",
              padding: "10px 22px",
              fontSize: 18,
              fontWeight: 800,
              boxShadow: "4px 4px 0px #15131c",
            }}
          >
            Turbo Modules &amp; AI Apps
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
