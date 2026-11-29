import { ShapeType } from '../types';

export type ShapeCategory = 'Primitive' | 'Nature' | 'Structural' | 'Puzzle';

export interface ShapeLibraryEntry {
  type: ShapeType;
  label: string;
  category: ShapeCategory;
  description: string;
  shadowCharacteristics: string;
  assetPath?: string;
  defaultScale: [number, number, number];
  hasIndependentParts: boolean;
}

/** The single registry used by the existing shape picker. */
export const SHAPE_LIBRARY: ShapeLibraryEntry[] = [
  { type: 'cube', label: 'Cube', category: 'Primitive', description: 'Chamfered solid', shadowCharacteristics: 'Strong block silhouette', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'sphere', label: 'Sphere', category: 'Primitive', description: 'Round core', shadowCharacteristics: 'Soft rounded silhouette', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'cylinder', label: 'Cylinder', category: 'Primitive', description: 'Fluted column', shadowCharacteristics: 'Tall, ribbed silhouette', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'rod', label: 'Rod', category: 'Primitive', description: 'Slender bar', shadowCharacteristics: 'Narrow line shadow', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'ring', label: 'Torus Ring', category: 'Primitive', description: 'Donut loop', shadowCharacteristics: 'Open circular silhouette', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'cone', label: 'Cone', category: 'Primitive', description: 'Tapered spire', shadowCharacteristics: 'Pointed silhouette', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'teapot', label: 'Teapot', category: 'Primitive', description: 'Utah classic', shadowCharacteristics: 'Detailed composite silhouette', defaultScale: [1, 1, 1], hasIndependentParts: true },
  { type: 'bird', label: 'Bird', category: 'Nature', description: 'Winged flyer', shadowCharacteristics: 'Spread-wing silhouette', defaultScale: [1, 1, 1], hasIndependentParts: true },
  { type: 'key', label: 'Key', category: 'Structural', description: 'Antique bit', shadowCharacteristics: 'Fine cut-out details', defaultScale: [1, 1, 1], hasIndependentParts: true },
  { type: 'chair', label: 'Chair', category: 'Structural', description: 'High-back seat', shadowCharacteristics: 'Open structural silhouette', defaultScale: [1, 1, 1], hasIndependentParts: true },
  { type: 'arch', label: 'Arch', category: 'Structural', description: 'Roman portal', shadowCharacteristics: 'Large opening and pillars', defaultScale: [1, 1, 1], hasIndependentParts: true },
  { type: 'spiral', label: 'Spiral', category: 'Structural', description: 'Helical curve', shadowCharacteristics: 'Layered curved shadow', defaultScale: [1, 1, 1], hasIndependentParts: true },
  { type: 'feather-structure', label: 'Feather Structure', category: 'Nature', description: 'Unity procedural feather', shadowCharacteristics: 'Fine branching silhouette', assetPath: '/models/shadowplay/Feather_Structure.glb', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'gear-a-24t', label: 'Gear A — 24 Teeth', category: 'Structural', description: '24-tooth procedural gear', shadowCharacteristics: 'Detailed tooth silhouette', assetPath: '/models/shadowplay/Gear_A_24T.glb', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'gear-b-16t', label: 'Gear B — 16 Teeth', category: 'Structural', description: '16-tooth procedural gear', shadowCharacteristics: 'Detailed tooth silhouette', assetPath: '/models/shadowplay/Gear_B_16T.glb', defaultScale: [1, 1, 1], hasIndependentParts: false },
  { type: 'gear-assembly', label: 'Gear Assembly', category: 'Structural', description: 'Two-geared Unity assembly', shadowCharacteristics: 'Combined interlocking tooth silhouettes', assetPath: '/models/shadowplay/Gear_Assembly.glb', defaultScale: [1, 1, 1], hasIndependentParts: true },
  { type: 'gyroid', label: 'Gyroid', category: 'Puzzle', description: 'Periodic procedural surface', shadowCharacteristics: 'Patterned perforated shadow', assetPath: '/models/shadowplay/Gyroid.glb', defaultScale: [1, 1, 1], hasIndependentParts: false },
];

export const SHAPE_LIBRARY_BY_TYPE = new Map(
  SHAPE_LIBRARY.map((entry) => [entry.type, entry]),
);

export const isImportedShape = (shape: ShapeType): boolean =>
  Boolean(SHAPE_LIBRARY_BY_TYPE.get(shape)?.assetPath);
