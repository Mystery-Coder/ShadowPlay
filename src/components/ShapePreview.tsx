import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShapeType } from '../types';
import { createObjectMesh } from '../engine/procedural-models';
import { createImportedModel } from '../engine/asset-loader';
import { isImportedShape } from '../engine/shape-library';

interface ShapePreviewProps {
  shape: ShapeType;
  label: string;
}

/**
 * All cards share ONE WebGL renderer/context. Each React-owned canvas is a
 * 2D canvas receiving a snapshot from that renderer. This avoids exhausting
 * the browser's WebGL context limit when many shape cards are visible.
 */
let sharedRenderer: THREE.WebGLRenderer | null = null;
let rendererUnavailable = false;

function getSharedRenderer(): THREE.WebGLRenderer {
  if (sharedRenderer) return sharedRenderer;
  if (rendererUnavailable) throw new Error('WebGL preview renderer is unavailable');

  try {
    sharedRenderer = new THREE.WebGLRenderer({
      alpha: false,
      antialias: true,
      powerPreference: 'low-power',
      preserveDrawingBuffer: true,
    });
    sharedRenderer.setPixelRatio(1);
    sharedRenderer.outputColorSpace = THREE.SRGBColorSpace;
    sharedRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    sharedRenderer.toneMappingExposure = 1.15;
    sharedRenderer.setClearColor('#0f172a', 1);
    return sharedRenderer;
  } catch (error) {
    rendererUnavailable = true;
    throw error;
  }
}

/** Small, isolated, on-demand 3D thumbnail using a single shared GPU context. */
export const ShapePreview: React.FC<ShapePreviewProps> = ({ shape, label }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '120px' },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    let previewRoot: THREE.Group | null = null;

    const renderPreview = async () => {
      try {
        previewRoot = isImportedShape(shape)
          ? await createImportedModel(shape, '#cbd5e1')
          : createObjectMesh(shape, '#cbd5e1');

        if (cancelled || !hostRef.current || !canvasRef.current) {
          if (previewRoot) disposePreview(previewRoot);
          return;
        }

        const host = hostRef.current;
        const canvas = canvasRef.current;
        const width = Math.max(1, Math.floor(host.clientWidth || 140));
        const height = Math.max(1, Math.floor(host.clientHeight || 76));
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        const renderWidth = Math.max(1, Math.floor(width * pixelRatio));
        const renderHeight = Math.max(1, Math.floor(height * pixelRatio));

        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#0f172a');
        scene.add(previewRoot);

        const bounds = new THREE.Box3().setFromObject(previewRoot);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        bounds.getSize(size);
        bounds.getCenter(center);
        previewRoot.position.sub(center);
        previewRoot.updateMatrixWorld(true);

        const maxDimension = Math.max(size.x, size.y, size.z, 0.01);
        const camera = new THREE.PerspectiveCamera(34, renderWidth / renderHeight, 0.01, 100);
        const distance =
          (maxDimension / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)))) * 1.8;
        camera.position.set(distance * 0.9, distance * 0.68, distance * 1.2);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

        scene.add(new THREE.AmbientLight(0xffffff, 1.6));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(3, 5, 4);
        scene.add(key);
        const fill = new THREE.DirectionalLight(0x8ba8ff, 0.9);
        fill.position.set(-4, 1, -3);
        scene.add(fill);

        const renderer = getSharedRenderer();
        renderer.setPixelRatio(1);
        renderer.setSize(renderWidth, renderHeight, false);
        renderer.render(scene, camera);

        // The per-card canvas is a normal 2D canvas owned entirely by React.
        canvas.width = renderWidth;
        canvas.height = renderHeight;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('2D preview canvas is unavailable');
        context.clearRect(0, 0, renderWidth, renderHeight);
        context.drawImage(renderer.domElement, 0, 0, renderWidth, renderHeight);
        if (!cancelled) {
          setFailed(false);
          setRendered(true);
        }
      } catch (error) {
        console.warn(`Unable to render ${shape} preview`, error);
        if (!cancelled) setFailed(true);
      } finally {
        if (previewRoot) {
          disposePreview(previewRoot);
          previewRoot = null;
        }
      }
    };

    void renderPreview();
    return () => {
      cancelled = true;
      // Do not dispose the shared renderer here: other cards use the same
      // WebGL context and disposing it would break their previews.
      if (previewRoot) {
        disposePreview(previewRoot);
        previewRoot = null;
      }
    };
  }, [shape, visible]);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={`${label} 3D preview`}
      className="relative w-full h-[76px] rounded-lg overflow-hidden bg-slate-950 border border-slate-800"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block w-full h-full"
        aria-hidden="true"
      />
      {failed && (
        <span className="absolute inset-0 flex items-center justify-center bg-slate-900/90 px-2 text-center text-[10px] text-amber-300">
          Preview unavailable
        </span>
      )}
      {!visible && !rendered && (
        <span className="absolute inset-0 flex items-center justify-center text-[10px] text-slate-500">
          3D preview
        </span>
      )}
    </div>
  );
};

function disposePreview(root: THREE.Object3D): void {
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry.dispose();
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    materials.forEach((material) => material.dispose());
  });
}
