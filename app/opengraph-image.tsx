import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Mohammed Maqsood Ahmed, Senior AI-Cloud Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/person-cutout.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0d0f0c", color: "#eef1e8" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 620, paddingLeft: 72 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05 }}>Mohammed Maqsood Ahmed</div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#c8f542" }}>Senior AI-Cloud Engineer</div>
          <div style={{ marginTop: 16, fontSize: 26, color: "#b9c0b0" }}>Edge inference, LLM apps, AWS platforms</div>
        </div>
        <img
          src={`data:image/png;base64,${photo}`}
          alt=""
          width={613}
          height={570}
          style={{ position: "absolute", right: 0, bottom: 0 }}
        />
      </div>
    ),
    size
  );
}
