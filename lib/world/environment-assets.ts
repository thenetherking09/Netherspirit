/**
 * Canonical asset manifest for the Netherworld Castle environment renderer.
 * Authored GLB environments live under public/assets/castle/environments.
 * Keep rooms on the legacy renderer until each asset is created and approved.
 */
export type CastleEnvironmentAsset = {
  id: string;
  path: string;
  floor: "BASEMENT" | "FIRST" | "SECOND" | "THIRD";
  status: "planned" | "in_review" | "ready";
  description: string;
  mobilePath?: string;
};
export const CASTLE_ENVIRONMENT_ASSETS = {
  grandHall: { id: "grand-hall", path: "/assets/castle/environments/first-grand-hall.glb", floor: "FIRST", status: "planned", description: "Principal Gothic reception hall and first production environment." },
  chamberOfSouls: { id: "chamber-of-souls", path: "/assets/castle/environments/basement-chamber-of-souls.glb", floor: "BASEMENT", status: "planned", description: "Private stone chamber with restrained personal details." },
  galleryConcourse: { id: "gallery-concourse", path: "/assets/castle/environments/second-gallery-concourse.glb", floor: "SECOND", status: "planned", description: "Architectural spine connecting the ten permanent gallery corridors." },
  imperialSanctum: { id: "imperial-sanctum", path: "/assets/castle/environments/third-imperial-sanctum.glb", floor: "THIRD", status: "planned", description: "Monumental sovereign environment, architecturally distinct." },
} as const satisfies Record<string, CastleEnvironmentAsset>;
export type CastleEnvironmentAssetKey = keyof typeof CASTLE_ENVIRONMENT_ASSETS;
export function getCastleEnvironmentAsset(key: CastleEnvironmentAssetKey): CastleEnvironmentAsset {
  return CASTLE_ENVIRONMENT_ASSETS[key];
}
