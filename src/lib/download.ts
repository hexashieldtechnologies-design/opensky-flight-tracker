import asset from "@/assets/windows-sky-win-x64.zip.asset.json";

/** The current Windows build offered on the site. Replace the asset pointer when a new build ships. */
export const windowsDownload = {
  url: "https://download1587.mediafire.com/u72thpmgtbtgo22rYNUQqRSuWvMZsAbrU0g4Yl_3JfE-R8Vs4_N-zB5Qf5f5z3pGhNF18zSZ8cZZ0lRXWl2Ycyflw9soyXVzs3ZEDiekJPgoxddMekwS8-SPs9PFW13b2fmfsvogMChAhpMZrB1p9L8wNYRDKCpc6cWWlyKXxHsOqQ/tw437iclsj9iy6r/WindowsSky-0.9.9-win-x64.zip",
  fileName: asset.original_filename,
  version: "0.9.9",
  sizeLabel: `${Math.round(asset.size / 1_000_000)} MB`,
} as const;
