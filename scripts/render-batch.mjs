import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Nur in der Cloud-Sandbox gesetzt (kein Download-Zugriff auf remotion.media
// dort); lokal lädt Remotion den Browser beim ersten Lauf automatisch.
const containerBrowserPath = "/opt/pw-browsers/chromium_headless_shell";
const browserExecutable = existsSync(containerBrowserPath)
  ? containerBrowserPath
  : undefined;

// TODO: durch echte Lead-Daten ersetzen (z.B. aus einer CSV eingelesen).
const leads = [
  { firma: "Schreinerei Hoffmann", ort: "Köln" },
  { firma: "Metallbau Westphal", ort: "Dortmund" },
  { firma: "Elektro Brandt GmbH", ort: "Essen" },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function main() {
  console.log("Bundling...");
  const bundleLocation = await bundle({
    entryPoint: path.join(__dirname, "../src/index.ts"),
  });

  for (const lead of leads) {
    const inputProps = { firma: lead.firma, ort: lead.ort };

    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: "MyComp",
      inputProps,
      browserExecutable,
    });

    const outputFile = path.join(
      __dirname,
      `../out/leads/${slugify(lead.firma)}.mp4`,
    );

    console.log(`Rendering ${lead.firma}...`);
    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: "h264",
      outputLocation: outputFile,
      inputProps,
      browserExecutable,
    });
    console.log(`-> ${outputFile}`);
  }

  console.log(`Fertig: ${leads.length} Videos gerendert.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
