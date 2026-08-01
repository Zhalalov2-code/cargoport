import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "MB Cargoport — Cargo Logistics, Vilnius, Lithuania";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logoData = await readFile(
    join(process.cwd(), "public/services/icon-cargoport-transparent.png")
  );
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #030713 0%, #0a1435 60%, #0d1c4a 100%)",
        }}
      >
        <img src={logoSrc} width={420} height={112} alt="" />
        <div
          style={{
            marginTop: 40,
            fontSize: 34,
            color: "#dbeafe",
            letterSpacing: 2,
          }}
        >
          Cargo Logistics · Vilnius, Lithuania
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 24,
            color: "#7dd3fc",
          }}
        >
          Sea Freight · Air Cargo · Door-to-Door Delivery
        </div>
      </div>
    ),
    { ...size }
  );
}
