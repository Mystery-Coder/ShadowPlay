import * as THREE from 'three';
import { GLTF, GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ShapeType } from '../types';
import { SHAPE_LIBRARY_BY_TYPE } from './shape-library';

const loader = new GLTFLoader();
const assetCache = new Map<string, Promise<GLTF>>();

function loadGltf(path: string): Promise<GLTF> {
  const cached = assetCache.get(path);
  if (cached) return cached;
  const request = new Promise<GLTF>((resolve, reject) => {
    loader.load(path, resolve, undefined, (error) => {
      reject(new Error(`Unable to load GLB "${path}": ${String(error)}`));
    });
  });
  assetCache.set(path, request);
  request.catch(() => assetCache.delete(path));
  return request;
}

/** Clones an imported hierarchy without flattening it or sharing disposable resources. */
export async function createImportedModel(
  shape: ShapeType,
  color?: string,
): Promise<THREE.Group> {
  const path = SHAPE_LIBRARY_BY_TYPE.get(shape)?.assetPath;
  if (!path) throw new Error(`No imported asset registered for shape "${shape}"`);
  const gltf = await loadGltf(path);
  const model = gltf.scene.clone(true) as THREE.Group;
  model.name = `Shape_${shape}`;
  model.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    mesh.geometry = mesh.geometry.clone();
    if (Array.isArray(mesh.material)) {
      mesh.material = mesh.material.map((material) => material.clone());
    } else if (mesh.material) {
      mesh.material = mesh.material.clone();
    }
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (color) {
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => {
        if ('color' in material) (material as THREE.MeshStandardMaterial).color.set(color);
      });
    }
  });
  model.userData = {
    isStudioObject: true,
    shape,
    importedAssetPath: path,
  };
  return model;
}

/** Releases cached source GLTF resources when the studio engine is torn down. */
export function disposeImportedAssetCache(): void {
  for (const request of assetCache.values()) {
    request.then((gltf) => {
      gltf.scene.traverse((child) => {
        if (!(child as THREE.Mesh).isMesh) return;
        const mesh = child as THREE.Mesh;
        mesh.geometry.dispose();
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        materials.forEach((material) => material.dispose());
      });
    }).catch(() => undefined);
  }
  assetCache.clear();
}
