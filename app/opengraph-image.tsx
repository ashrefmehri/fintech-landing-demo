import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Kova: Get paid. It's already sorted.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const POT_BARS = [
  { name: "Tax", color: "#E3B04B", height: 108 },
  { name: "Savings", color: "#1F5C4F", height: 84 },
  { name: "Spending", color: "#4C6FD8", height: 72 },
];

const bold = await readFile(
  join(process.cwd(), "assets/SchibstedGrotesk-700.ttf"),
);
const extraBold = await readFile(
  join(process.cwd(), "assets/SchibstedGrotesk-800.ttf"),
);

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 72px",
        background: "#0F3D35",
        color: "#E9EFEC",
        fontFamily: "Schibsted Grotesk",
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <svg width="52" height="52" viewBox="0 0 30 30">
          <rect x="2" y="16" width="7" height="12" rx="2" fill="#E3B04B" />
          <rect x="11.5" y="10" width="7" height="18" rx="2" fill="#7CC4B4" />
          <rect x="21" y="4" width="7" height="24" rx="2" fill="#E9EFEC" />
        </svg>
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
          }}
        >
          Kova
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: "-0.045em",
        }}
      >
        <div>{"Get paid. It's"}</div>
        <div>already sorted.</div>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {POT_BARS.map((pot) => (
          <div
            key={pot.name}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                width: 200,
                height: 130,
                borderRadius: 18,
                overflow: "hidden",
                background: "#EEF1F4",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: pot.height,
                  borderRadius: "18px 18px 0 0",
                  background: pot.color,
                }}
              />
            </div>
            <div style={{ fontSize: 28 }}>{pot.name}</div>
          </div>
        ))}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Schibsted Grotesk", data: bold, weight: 700 },
        { name: "Schibsted Grotesk", data: extraBold, weight: 800 },
      ],
    },
  );
}
