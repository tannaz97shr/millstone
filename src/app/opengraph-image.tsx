import { ImageResponse } from "next/og";
import { shellContent } from "@/shared/content/shell";
import { loadPreviewFonts } from "@/shared/og/loadPreviewFonts";
import { MillstoneMark } from "@/shared/og/MillstoneMark";
import { previewTokens as t } from "@/shared/og/previewTokens";

// Social preview for every page (Open Graph and, by fallback, X/Twitter).
// Generated once at build time.

const copy = shellContent.previewImage;

export const alt = copy.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: t.flour,
          fontFamily: "Atkinson",
          color: t.ink,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Big stone, cropped off the right edge. */}
        <div style={{ position: "absolute", right: -190, top: 40, display: "flex" }}>
          <MillstoneMark size={540} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "60px 0 64px 72px",
            width: 860,
            height: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <MillstoneMark size={60} detailed={false} />
            <div style={{ display: "flex", fontFamily: "Bitter", fontSize: 52, color: t.crust }}>
              {shellContent.brandName}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: t.inkMuted,
                marginBottom: 14,
              }}
            >
              {copy.eyebrow}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Bitter",
                fontSize: 66,
                lineHeight: 1.1,
              }}
            >
              {copy.headline.split("\n").map((line) => (
                <div key={line} style={{ display: "flex" }}>
                  {line}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 28, color: t.inkMuted, marginTop: 20 }}>
              {copy.body}
            </div>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {copy.branches.map((branch) => (
              <div
                key={branch}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 22px",
                  borderRadius: 999,
                  backgroundColor: t.flourRaised,
                  border: `2px solid ${t.line}`,
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                {branch}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "100%",
            height: 14,
            backgroundColor: t.crust,
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size, fonts: await loadPreviewFonts() },
  );
}
