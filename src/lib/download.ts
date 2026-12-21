import asset from "@/assets/windows-sky-win-x64.zip.asset.json";

/** The current Windows build offered on the site. Replace the asset pointer when a new build ships. */
export const windowsDownload = {
  url: asset.url,
  fileName: asset.original_filename,
  version: "0.9.9",
  sizeLabel: `${Math.round(asset.size / 1_000_000)} MB`,
} as const;
