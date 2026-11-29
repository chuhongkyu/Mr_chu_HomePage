import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * 한 번 퍼지는 데 걸리는 시간(초).
 *
 * 배경이 흑백 선화로 빽빽해서 0.9 초에 사라지면 눈이 못 따라온다. 캐릭터가
 * 달려가는 동안에도 남아 "저기로 간다" 를 보여 준다.
 */
const DURATION = 1.2;
/** 두 번째 링이 늦게 출발하는 양. 겹쳐 퍼져야 물결로 읽힌다. */
const SECOND_RING_DELAY = 0.2;

/**
 * 레이캐스트에서 빼는 표시. 물결은 바닥 바로 위에 뜨므로, 잡히면 그 자리를
 * 다시 누른 클릭이 바닥 대신 물결에 맞는다.
 */
const SKIP = () => {};

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
const easeOut = (x: number) => 1 - (1 - x) ** 3;

export type TouchRippleProps = {
  position: [number, number, number];
  /** 다 퍼졌을 때 링의 반지름. 부모 좌표계 단위다. */
  radius?: number;
  color?: THREE.ColorRepresentation;
  /** 주면 이 주기(초)로 계속 퍼진다. 안내용 데모가 쓴다. */
  loop?: number;
  /** 반복의 시작을 이만큼 늦춘다. 손가락이 닿는 순간에 맞출 때 쓴다. */
  offset?: number;
  /** 한 번만 퍼지는 경우, 끝났을 때. 부모가 목록에서 지운다. */
  onDone?: () => void;
};

/**
 * 바닥을 누른 자리에 퍼지는 물결. 원판 하나와 링 두 겹.
 *
 * 바닥에 눕혀 그린다. 카메라가 비스듬히 내려다봐서 화면에서는 타원이 되는데,
 * 그래야 "바닥에 닿았다" 로 읽힌다. 화면을 향해 세우면 공중에 뜬 단추가 된다.
 *
 * 깊이는 쓰지 않는다. 바닥과 같은 높이라 쓰면 바닥 평면과 번갈아 깜빡인다.
 * 캐릭터는 불투명이라 먼저 그려져, 발밑을 지나는 링은 캐릭터 뒤로 가려진다.
 */
export const TouchRipple = ({
  position,
  radius = 6,
  color = "#22c1c3",
  loop,
  offset = 0,
  onDone,
}: TouchRippleProps) => {
  const dot = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const start = useRef<number | null>(null);
  const finished = useRef(false);

  // 링이 가늘면 선화의 선과 섞여 안 보인다. 그림 속 어떤 선보다 굵게 둔다.
  const geometry = useMemo(
    () => ({
      dot: new THREE.CircleGeometry(radius * 0.22, 32),
      ring: new THREE.RingGeometry(radius * 0.8, radius, 48),
    }),
    [radius]
  );

  const materials = useMemo(
    () =>
      [0, 1, 2].map(
        () =>
          new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            toneMapped: false,
            side: THREE.DoubleSide,
          })
      ),
    [color]
  );

  useEffect(
    () => () => {
      geometry.dot.dispose();
      geometry.ring.dispose();
      materials.forEach((m) => m.dispose());
    },
    [geometry, materials]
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

    const [dotMat, ring1Mat, ring2Mat] = materials;

    // 원판은 손끝이 닿은 순간 톡 튀었다가 빠르게 사라진다.
    const pd = clamp01(t / 0.18);
    const fd = clamp01((t - 0.12) / 0.45);
    dot.current?.scale.setScalar(0.4 + 0.6 * easeOut(pd));
    dotMat.opacity = 0.9 * pd * (1 - fd);

    const p1 = clamp01(t / DURATION);
    ring1.current?.scale.setScalar(0.2 + 1.0 * easeOut(p1));
    ring1Mat.opacity = t < 0 ? 0 : 0.85 * (1 - p1);

    const p2 = clamp01(
      (t - SECOND_RING_DELAY) / (DURATION - SECOND_RING_DELAY)
    );
    ring2.current?.scale.setScalar(0.2 + 0.75 * easeOut(p2));
    ring2Mat.opacity = t < SECOND_RING_DELAY ? 0 : 0.6 * (1 - p2);
  });

  return (
    // 바닥과 딱 붙이면 같은 깊이에서 싸운다. 아주 조금 띄운다.
    <group position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh
        raycast={SKIP}
        ref={dot}
        geometry={geometry.dot}
        material={materials[0]}
        position-z={0.06}
        renderOrder={2}
      />
      <mesh
        raycast={SKIP}
        ref={ring1}
        geometry={geometry.ring}
        material={materials[1]}
        position-z={0.05}
        renderOrder={2}
      />
      <mesh
        raycast={SKIP}
        ref={ring2}
        geometry={geometry.ring}
        material={materials[2]}
        position-z={0.05}
        renderOrder={2}
      />
    </group>
  );
};

export default TouchRipple;
