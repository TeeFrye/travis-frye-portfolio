import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/lib/data";

export const ogSize = { width: 1200, height: 630 };

// The light theme's tokens from globals.css. ImageResponse can't read CSS variables.
const colors = {
  background: "#e9efe3",
  foreground: "#13231a",
  muted: "#4f5b51",
  turf: "#14532d",
  contour: "#2b6b43",
  flag: "#ff6b57",
};

const portraitWidth = 330;
const bandHeight = 132;

const dataUri = (type: string, data: Buffer | string) =>
  `data:${type};base64,${Buffer.from(data).toString("base64")}`;

// Shared social preview card for LinkedIn, Slack, and other link unfurls.
export async function renderOgCard({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  const [headshot, contours, medium, black] = await Promise.all([
    readFile(join(process.cwd(), "public/images/headshot.png")),
    readFile(join(process.cwd(), "public/images/contours.svg"), "utf8"),
    readFile(join(process.cwd(), "src/assets/fonts/Archivo-Medium.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/Archivo-ExpandedBlack.ttf")),
  ]);
  const contourSrc = dataUri("image/svg+xml", contours.replace('stroke="#000"', `stroke="${colors.contour}"`));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: colors.background,
          color: colors.foreground,
          fontFamily: "Archivo",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: ogSize.width - portraitWidth - 64,
            height: ogSize.height - bandHeight,
            padding: "52px 44px 0 64px",
          }}
        >
          <div style={{ display: "flex", fontSize: 27, color: colors.muted }}>{eyebrow}</div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              marginLeft: -4,
              fontSize: title.length > 18 ? 68 : 84,
              fontFamily: "Archivo Expanded",
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: -3,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 31, lineHeight: 1.32 }}>{body}</div>
        </div>

        {/* The green, with the end of the putt */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: 0,
            bottom: 0,
            width: ogSize.width,
            height: bandHeight,
            overflow: "hidden",
            background: colors.turf,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={contourSrc} alt="" width={1200} height={420} style={{ position: "absolute", top: -120, left: 0 }} />
          <div
            style={{
              display: "flex",
              position: "absolute",
              left: 64,
              top: 44,
              fontSize: 32,
              color: colors.background,
            }}
          >
            {title === profile.name ? "travisfrye.dev" : `${profile.name} · travisfrye.dev`}
          </div>
          <svg width="220" height="100" viewBox="0 0 220 100" style={{ position: "absolute", left: 560, top: 12 }}>
            <path
              d="M0 60C50 92 110 96 178 80"
              fill="none"
              stroke={colors.background}
              strokeWidth="3"
              strokeDasharray="3 11"
              strokeLinecap="round"
            />
            <ellipse cx="182" cy="80" rx="16" ry="7" fill="#06150c" />
            <path d="M182 80V6" stroke={colors.background} strokeWidth="4" />
            <path d="M184 5l36 13-36 13z" fill={colors.flag} />
          </svg>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img
          src={dataUri("image/png", headshot)}
          alt=""
          width={portraitWidth}
          height={portraitWidth * 1.5}
          style={{ position: "absolute", right: 64, bottom: bandHeight, height: 446, objectFit: "cover", objectPosition: "50% 30%" }}
        />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Archivo", data: medium, weight: 500 },
        { name: "Archivo Expanded", data: black, weight: 900 },
      ],
    },
  );
}
