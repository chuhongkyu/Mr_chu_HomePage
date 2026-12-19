import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const DURATION = 0.9;
const DROPS = 8;

const SKIP = () => {};

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
const easeOut = (x: number) => 1 - (1 - x) ** 3;

export type InkSplashProps = {
  position: [number, number, number];
  radius?: number;
  color?: THREE.ColorRepresentation;
  loop?: number;
  offset?: number;
  onDone?: () => void;
};

export const InkSplash = ({
  position,
  radius = 2,
  color = "#1a1a1a",
  loop,
  offset = 0,
  onDone,
}: InkSplashProps) => {
  const drops = useRef<(THREE.Mesh | null)[]>([]);
  const start = useRef<number | null>(null);
  const finished = useRef(false);

  const layout = useMemo(() => {
    const tilt = Math.random() * Math.PI * 2;
    return Array.from({ length: DROPS }, (_, i) => {
      const angle =
        tilt + (i / DROPS) * Math.PI * 2 + (Math.random() - 0.5) * 0.6;
      return {
        dx: Math.cos(angle),
        dy: Math.sin(angle),
        reach: radius * (0.8 + Math.random() * 0.7),
        size: 0.4 + Math.random() * 0.6,
      };
    });
  }, [radius]);

  const geometry = useMemo(
    () => new THREE.CircleGeometry(radius * 0.13, 12),
    [radius]
  );

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      }),
    [color]
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  useFrame(({ clock }) => {
    if (start.current === null) start.current = clock.elapsedTime;
    let t = clock.elapsedTime - start.current - offset;

    if (loop) {
      t = ((t % loop) + loop) % loop;
    } else if (t > DURATION) {
      if (!finished.current) {
        finished.current = true;
        onDone?.();
      }
      return;
    }

    if (t < 0) {
      material.opacity = 0;
      return;
    }

    const fade = clamp01((t - 0.35) / (DURATION - 0.35));
    material.opacity = 0.9 * (1 - fade);

    const fly = easeOut(clamp01(t / 0.28));
    const pop = clamp01(t / 0.08);
    layout.forEach((d, i) => {
      const mesh = drops.current[i];
      if (!mesh) return;
      const dist = radius * 0.15 + (d.reach - radius * 0.15) * fly;
      mesh.position.set(d.dx * dist, d.dy * dist, 0);
      mesh.scale.setScalar(d.size * (1 - 0.3 * fly) * pop);
    });
  });

  return (
    <group position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <group position-z={0.06}>
        {layout.map((_, i) => (
          <mesh
            key={i}
            raycast={SKIP}
            ref={(m) => {
              drops.current[i] = m;
            }}
            geometry={geometry}
            material={material}
            renderOrder={2}
          />
        ))}
      </group>
    </group>
  );
};

export default InkSplash;
