import { ImageResponse } from "next/og";

/*
  The card WhatsApp, X and Facebook show when a link is shared.

  Built as markup rather than a static image so it stays crisp, stays in the
  brand colours, and can never go stale against the copy on the site.
*/
export const alt =
  "One Stop Garments — corporate, safety, uniform and political apparel in Kenya";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#24103d",
          padding: "72px",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 14, height: 56, background: "#f58220" }} />
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#f99b47",
            }}
          >
            One Stop Garments
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, lineHeight: 1.05, maxWidth: 900 }}>
            Clothing that puts your name on every street.
          </div>
          <div style={{ fontSize: 32, color: "#e7eaf0", marginTop: 26 }}>
            Corporate · Safety · Uniforms · Political · Nairobi
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#98a2b3",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: 26,
          }}
        >
          <span>Shirts · Suits · Jackets · Overalls · Uniforms · Caps · Lesos · Fleece · Totes</span>
          <span>Made to order · Nairobi</span>
        </div>
      </div>
    ),
    size,
  );
}
