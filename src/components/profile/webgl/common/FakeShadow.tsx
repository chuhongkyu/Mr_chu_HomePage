import { useEffect, useMemo } from "react";
import * as THREE from "three";

const SKIP = () => {};

const makeTexture = () => {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(0.5, "rgba(0,0,0,0.6)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
};

export type FakeShadowProps = {
  radius?: number;
  opacity?: number;
};

export const FakeShadow = ({ radius = 3, opacity = 0.18 }: FakeShadowProps) => {
  const texture = useMemo(makeTexture, []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity,
        depthWrite: false,
        toneMapped: false,
      }),
    [texture, opacity]
  );

  useEffect(
    () => () => {
      texture.dispose();
      material.dispose();
    },
    [texture, material]
  );

  return (
    <mesh
      raycast={SKIP}
      rotation={[-Math.PI / 2, 0, 0]}
      position-y={0.04}
      material={material}
      renderOrder={1}
    >
      <planeGeometry args={[radius * 2, radius * 2]} />
    </mesh>
  );
};

export default FakeShadow;
