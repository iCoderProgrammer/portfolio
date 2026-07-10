import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

// Social share preview (Open Graph + Twitter). Generated at build/request
// so it always reflects the current profile data — no static placeholder.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "80px",
          background: "#06060a",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* ambient glows */}
        <div
          style={{
            position: "absolute",
            top: -160,
            left: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "#6366f1",
            opacity: 0.35,
            filter: "blur(120px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -180,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "#ec4899",
            opacity: 0.3,
            filter: "blur(120px)",
          }}
        />

        {/* monogram + role badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "linear-gradient(135deg, #6366f1, #a855f7 55%, #ec4899)",
              color: "#fff",
              fontSize: 44,
              fontWeight: 700,
            }}
          >
            P
          </div>
          <div style={{ color: "#9a9aae", fontSize: 30, fontWeight: 600 }}>
            {profile.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 40,
            color: "#f3f3f8",
            fontSize: 96,
            fontWeight: 800,
            letterSpacing: -2,
          }}
        >
          {profile.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 24,
            maxWidth: 900,
            color: "#c7c7d4",
            fontSize: 34,
            lineHeight: 1.35,
          }}
        >
          Building scalable, high-performance web products at{" "}
          {profile.company}.
        </div>
      </div>
    ),
    size,
  );
}
