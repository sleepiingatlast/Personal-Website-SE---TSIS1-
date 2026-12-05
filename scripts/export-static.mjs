import { access, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

// Local packaging utility only; never imported by the application.
const root = process.cwd();
let source;
for (const candidate of [".output/public", "dist/client"]) {
  try {
    await access(join(root, candidate, "index.html"));
    source = candidate;
    break;
  } catch {
    /* Try the next build output. */
  }
}
if (!source) throw new Error("No prerendered index.html found. Run bun run build first.");
const destination = resolve(root, "dist/static");
await mkdir(destination, { recursive: true });
await cp(resolve(root, source), destination, { recursive: true });
const portrait = JSON.parse(await readFile("src/assets/sandugash-portrait.png.asset.json", "utf8"));
const origin = process.argv[2];
if (!origin)
  throw new Error(
    "Supply the preview or published site URL to download the portrait for standalone hosting.",
  );
const response = await fetch(new URL(portrait.url, origin));
if (!response.ok || !response.headers.get("content-type")?.startsWith("image/"))
  throw new Error(
    "Unable to download the portrait. Check that the supplied site URL is accessible.",
  );
const assetPath = join(destination, new URL(portrait.url, "https://example.invalid").pathname);
await mkdir(dirname(assetPath), { recursive: true });
await writeFile(assetPath, new Uint8Array(await response.arrayBuffer()));
console.log("Static site ready in dist/static/. Upload its contents to InfinityFree htdocs/.");
