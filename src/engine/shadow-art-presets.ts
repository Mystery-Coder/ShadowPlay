import { StudioLight, StudioObject } from "../types";

/** Coastal Night remains the original selectable composition. */
export const COASTAL_NIGHT_OBJECTS: StudioObject[] = [
  { id: "art-lighthouse-tower", name: "Lighthouse Tower", shape: "cylinder", position: [1.55, 1.05, 0.65], rotation: [0, 0, 0], scale: [0.34, 1.85, 0.34], color: "#d8b48a" },
  { id: "art-lighthouse-base", name: "Lighthouse Base", shape: "cylinder", position: [1.15, 0.18, 0.65], rotation: [0, 0, 0], scale: [0.52, 0.22, 0.52], color: "#b8895c" },
  { id: "art-lighthouse-balcony", name: "Lighthouse Balcony", shape: "ring", position: [1.15, 2.0, 0.65], rotation: [90, 0, 0], scale: [0.62, 0.62, 0.16], color: "#e7c49b" },
  { id: "art-lighthouse-lantern", name: "Lantern Room", shape: "cylinder", position: [1.15, 2.18, 0.65], rotation: [0, 0, 0], scale: [0.30, 0.38, 0.30], color: "#d9b58b" },
  { id: "art-lighthouse-roof", name: "Lighthouse Roof", shape: "cone", position: [1.15, 2.58, 0.65], rotation: [0, 0, 0], scale: [0.43, 0.38, 0.43], color: "#9d6845" },
  { id: "art-lighthouse-finial", name: "Roof Finial", shape: "sphere", position: [1.15, 2.98, 0.65], rotation: [0, 0, 0], scale: [0.09, 0.09, 0.09], color: "#e6c39b" },
  { id: "art-moon", name: "Crescent Moon", shape: "crescent", position: [-1.75, 3.15, 0.75], rotation: [0, 0, 12], scale: [0.82, 0.82, 0.82], color: "#e8c79f" },
  { id: "art-bird-1", name: "Bird One", shape: "bird", position: [-0.25, 3.05, 0.55], rotation: [0, -12, 0], scale: [0.46, 0.46, 0.46], color: "#d9b58b" },
  { id: "art-bird-2", name: "Bird Two", shape: "bird", position: [-0.85, 2.65, 0.58], rotation: [0, 8, 0], scale: [0.36, 0.36, 0.36], color: "#d9b58b" },
  { id: "art-bird-3", name: "Bird Three", shape: "bird", position: [-1.25, 2.25, 0.62], rotation: [0, -5, 0], scale: [0.29, 0.29, 0.29], color: "#d9b58b" },
  { id: "art-boat-hull", name: "Sailboat Hull", shape: "cube", position: [-1.15, 1.48, 0.62], rotation: [0, 0, 0], scale: [0.95, 0.14, 0.16], color: "#b8895c" },
  { id: "art-boat-mast", name: "Sailboat Mast", shape: "cylinder", position: [-1.15, 1.85, 0.62], rotation: [0, 0, 0], scale: [0.09, 0.9, 0.09], color: "#e4c29a" },
  { id: "art-boat-sail-a", name: "Main Sail", shape: "triangle-prism", position: [-1.35, 1.85, 0.64], rotation: [0, 90, 0], scale: [0.025, 0.82, 0.58], color: "#e6c39b" },
  { id: "art-boat-sail-b", name: "Fore Sail", shape: "triangle-prism", position: [-0.90, 1.65, 0.67], rotation: [0, 90, 0], scale: [0.025, 0.62, 0.38], color: "#d4ad83" },
  { id: "art-wave-back", name: "Distant Wave", shape: "wave-tube", position: [0, 1.05, 0.82], rotation: [0, 0, 0], scale: [2.15, 2.2, 0.32], color: "#c99b70" },
  { id: "art-wave-mid", name: "Middle Wave", shape: "wave-tube", position: [0, 0.75, 0.45], rotation: [0, 0, 0], scale: [2.45, 2.2, 0.34], color: "#e0b88d" },
  { id: "art-wave-front", name: "Foreground Wave", shape: "wave-tube", position: [0, 0.45, 0.12], rotation: [0, 0, 0], scale: [2.65, 2.2, 0.36], color: "#b98258" },
];



export const COASTAL_NIGHT_LIGHTS: StudioLight[] = [{
  id: "art-coastal-key", name: "Coastal Sunset Spotlight", type: "spot",
  position: [0, 3.5, -12], targetPosition: [0, 2.4, 6], color: "#ffd2a1",
  intensity: 5.2, distance: 35, angle: 0.95, penumbra: 0.15, enabled: true, castShadow: true,
}];



