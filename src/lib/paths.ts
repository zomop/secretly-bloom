/**
 * Prefix for assets when hosted under a subpath (GitHub Pages repository site).
 * Set NEXT_PUBLIC_BASE_PATH="/secretly-bloom" in the Pages build only.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const assetPath = (path: string): string => `${BASE_PATH}${path}`;
