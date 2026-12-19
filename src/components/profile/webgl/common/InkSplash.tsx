import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const DURATION = 1.1;
const DROPS = 7;

const SKIP = () => {};

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const easeOutBack = (x: number) => {
  const c = 1.9;
  return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
};

const blobShape = (radius: number, seed: number) => {
  const points: THREE.Vector2[] = [];
  const steps = 40;
  for (let i = 0; i < steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    const wobble =
      0.16 * Math.sin(a * 3 + seed) +
      0.1 * Math.sin(a * 5 + seed * 2.3) +
      0.06 * Math.sin(a * 9 + seed * 4.1);
    const r = radius * (0.82 + wobble);
    points.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r));
  }
  return new THREE.ShapeGeometry(new THREE.Shape(points));
};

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
  radius = 3,
  color = "#1a1a1a",
  loop,
  offset = 0,
  onDone,
}: InkSplashProps) => {
  const blob = useRef<THREE.Mesh>(null);
  const drops = useRef<(THREE.Mesh | null)[]>([]);
  const start = useRef<number | null>(null);
  const finished = useRef(false);

  const layout = useMemo(() => {
    const seed = Math.random() * 10;
    const tilt = Math.random() * Math.PI * 2;
    return {
      seed,
      tilt,
      drops: Array.from({ length: DROPS }, (_, i) => {
        const angle =
          tilt + (i / DROPS) * Math.PI * 2 + (Math.random() - 0.5) * 0.7;
        return {
          dx: Math.cos(angle),
          dy: Math.sin(angle),
          reach: radius * (1.2 + Math.random() * 1.1),
          size: 0.35 + Math.random() * 0.65,
        };
      }),
    };
  }, [radius]);

  const geometry = useMemo(
    () => ({
      blob: blobShape(radius, layout.seed),
      drop: new THREE.CircleGeometry(radius * 0.16, 16),
    }),
    [radius, layout.seed]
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
      geometry.blob.dispose();
      geometry.drop.dispose();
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

    const grow = clamp01(t / 0.14);
    const fade = clamp01((t - 0.45) / (DURATION - 0.45));
    material.opacity = 0.88 * (1 - fade);

    if (blob.current) {
      const s = 0.25 + 0.75 * easeOutBack(grow);
      blob.current.scale.set(s, s * (0.92 + 0.08 * grow), 1);
    }

    const fly = easeOut(clamp01(t / 0.32));
    layout.drops.forEach((d, i) => {
      const mesh = drops.current[i];
      if (!mesh) return;
      const dist = radius * 0.6 + (d.reach - radius * 0.6) * fly;
      mesh.position.set(d.dx * dist, d.dy * dist, 0);
      mesh.scale.setScalar(d.size * (1 - 0.35 * fly) * Math.min(1, grow * 2));
    });
  });

  return (
    <group position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <group position-z={0.06} rotation-z={layout.tilt}>
        <mesh
          raycast={SKIP}
          ref={blob}
          geometry={geometry.blob}
          material={material}
          renderOrder={2}
        />
      </group>
      <group position-z={0.06}>
        {layout.drops.map((_, i) => (
          <mesh
            key={i}
            raycast={SKIP}
            ref={(m) => {
              drops.current[i] = m;
            }}
            geometry={geometry.drop}
            material={material}
            renderOrder={2}
          />
        ))}
      </group>
    </group>
  );
};

export default InkSplash;
