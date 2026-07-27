import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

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
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1F331A 0%, #14231A 60%, #0d160f 100%)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#C6A15B",
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 999, background: "#C6A15B", display: "flex" }} />
          Escola Cristã · Bilíngue · Internacional
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 68,
            color: "#FBFAF6",
            lineHeight: 1.1,
            display: "flex",
            maxWidth: 980,
          }}
        >
          {SITE.fullName}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 30,
            color: "rgba(251,250,246,0.75)",
            fontFamily: "Arial, sans-serif",
            display: "flex",
            maxWidth: 900,
          }}
        >
          Formando líderes para transformar o mundo.
        </div>
      </div>
    ),
    { ...size }
  );
}
