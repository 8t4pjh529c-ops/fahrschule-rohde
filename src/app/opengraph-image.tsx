import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt =
  "Fahrschule Stefan Rohde — Leipzig-Engelsdorf (Engelsdorfer Str. 263)";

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
          backgroundColor: "#ECF0F1",
          padding: "56px 64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              backgroundColor: "#111111",
              color: "#ECF0F1",
              padding: "10px 24px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            FAHRSCHULE STEFAN ROHDE · LEIPZIG-ENGELSDORF
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: "#FE7D21",
              color: "#FFFFFF",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            0173 / 3701144
          </div>
        </div>

        {/* Center giant display statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div
            style={{
              fontSize: "106px",
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: "-0.03em",
              color: "#FE7D21",
              textTransform: "uppercase",
            }}
          >
            SICHER FAHREN.
          </div>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              color: "#111111",
              textTransform: "uppercase",
            }}
          >
            VERDÄCHTIG ENTSPANNT.
          </div>
        </div>

        {/* Bottom pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(17,17,17,0.12)",
            paddingTop: "26px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
              fontSize: "22px",
              fontWeight: 700,
              color: "#111111",
            }}
          >
            <span>Engelsdorfer Str. 263</span>
            <span style={{ color: "#FE7D21" }}>·</span>
            <span>04319 Leipzig</span>
            <span style={{ color: "#FE7D21" }}>·</span>
            <span>PKW 75 € / 45 Min.</span>
          </div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#757575",
            }}
          >
            B197 · B · A · B196 · BE · ASF
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
