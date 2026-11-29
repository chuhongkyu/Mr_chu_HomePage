"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { BASE_VIEW_HEIGHT } from "@/components/profile/constants/zoomStages";
import { useGuideStore } from "@/components/profile/store/useGuideStore";
import { useCurrentProject } from "@/components/profile/store/useSceneStore";
import { useZoomStore } from "@/components/profile/store/useZoomStore";

import styles from "@/components/profile/layout/ViewGuide.module.scss";

/** 내비가 올라오고 첫 장면이 자리 잡은 뒤에 띄운다. 로딩 위에 겹치면 못 본다. */
const INTRO_DELAY_MS = 1600;

/** 담는 세로가 이만큼 움직이면 직접 굴려 본 것으로 친다. */
const ZOOM_MOVED = 2;

/** 카드 안내는 누르지 않아도 이만큼 지나면 접는다. 계속 떠 있으면 카드를 가린다. */
const CARD_HINT_MS = 8000;

/**
 * 안내를 띄워도 되는지.
 *
 * 본 기록은 localStorage 에 있어서 서버는 모른다. 첫 렌더에 바로 그리면
 * 서버가 그린 것과 달라 하이드레이션이 깨지므로, 마운트한 뒤에만 판단한다.
 */
const useReady = (delay = 0) => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);
  return ready;
};

type HintProps = {
  gesture: "pinch" | "tap";
  /**
   * 기기마다 할 말이 다르다. 둘 다 그려 두고 CSS 가 하나만 보인다 —
   * JS 로 기기를 재면 그 사이 엉뚱한 문구가 한 번 보인다.
   */
  title: { touch: string; mouse: string };
  sub: string;
  onClose: () => void;
};

const Hint = ({ gesture, title, sub, onClose }: HintProps) => (
  <div className={styles.hint} role="status">
    <Image
      className={styles.hand}
      data-gesture={gesture}
      src={`/assets/img/guide/${gesture}.png`}
      alt=""
      width={80}
      height={80}
    />
    <p className={styles.title}>
      <span className={styles.onTouch}>{title.touch}</span>
      <span className={styles.onMouse}>{title.mouse}</span>
    </p>
    <p className={styles.sub}>{sub}</p>
    <button type="button" className={styles.close} onClick={onClose}>
      알겠어요
    </button>
  </div>
);

/**
 * 처음 온 사람에게 이 사이트를 보는 법을 알려 준다.
 *
 * 씬은 버튼이 아니라 줌으로 넘어간다. 알려 주지 않으면 첫 장면만 보고 나간다.
 * 안내는 말로 끝내지 않고 직접 해 보면 사라진다 — 줌을 굴리면 줌 안내가
 * 할 일을 다 한 것이다. 젠아이모 안내는 여기 없다. 카드로 띄우면 정작
 * 움직여 볼 캐릭터를 가려서, 바닥 위에서 직접 시범을 보인다(`GroundFinger`).
 */
export const ViewGuide = () => {
  const done = useGuideStore((s) => s.done);
  const complete = useGuideStore((s) => s.complete);
  const ready = useReady(INTRO_DELAY_MS);

  useEffect(() => {
    if (done.zoom) return;
    return useZoomStore.subscribe((state) => {
      if (Math.abs(state.viewHeight - BASE_VIEW_HEIGHT) > ZOOM_MOVED) {
        complete("zoom");
      }
    });
  }, [done.zoom, complete]);

  if (!ready) return null;

  if (!done.zoom) {
    return (
      <Hint
        gesture="pinch"
        title={{
          touch: "두 손가락으로 줌인·줌아웃 해 보세요",
          mouse: "휠을 굴려 보세요",
        }}
        sub="가까이 다가가고 멀어지면서 다른 시기로 넘어가요"
        onClose={() => complete("zoom")}
      />
    );
  }

  return null;
};

/**
 * 아래 카드를 가리키는 손. 내비 안에 둔다.
 *
 * 화면 좌표로 띄우면 카드 높이가 씬마다 달라서 손끝이 빗나간다. 카드와 같은
 * 상자에 얹어야 어느 씬에서든 같은 자리를 짚는다.
 */
export const CardHint = () => {
  const done = useGuideStore((s) => s.done);
  const complete = useGuideStore((s) => s.complete);
  const currentId = useCurrentProject().id;
  const ready = useReady();

  // 젠아이모 안내와 겹치면 둘 다 못 읽는다. 그쪽이 먼저다.
  const blocked = currentId === "genaimo" && !done.genaimo;
  const show = ready && done.zoom && !done.card && !blocked;

  useEffect(() => {
    if (!show) return;
    const timer = window.setTimeout(() => complete("card"), CARD_HINT_MS);
    return () => window.clearTimeout(timer);
  }, [show, complete]);

  if (!show) return null;

  return (
    <div className={styles.card} aria-hidden>
      <span className={styles.bubble}>
        카드를 누르면 자세한 이야기가 열려요
      </span>
      <Image
        className={styles.pointer}
        data-gesture="tap"
        src="/assets/img/guide/tap.png"
        alt=""
        width={64}
        height={64}
      />
    </div>
  );
};

/**
 * 바닥을 톡톡 누르는 손가락. 3D 씬 안의 `Html` 에 얹어 바닥 한 점에 붙인다.
 *
 * 손끝이 그림의 왼쪽 위라, 그 점이 바닥에 닿도록 상자를 그만큼 끌어 올린다.
 * 누르는 박자는 `TouchRipple` 의 `loop` 와 같아야 물결이 손끝에서 퍼진다.
 */
export const GroundFinger = () => (
  <div className={styles.ground} aria-hidden>
    <Image
      className={styles.groundHand}
      src="/assets/img/guide/tap.png"
      alt=""
      width={56}
      height={56}
    />
    <span className={styles.groundLabel}>
      <span className={styles.onTouch}>바닥을 눌러 보세요</span>
      <span className={styles.onMouse}>바닥을 클릭해 보세요</span>
    </span>
  </div>
);

/** 손가락이 한 번 누르는 데 걸리는 시간(초). 물결 주기와 맞춘다. */
export const GROUND_TAP_PERIOD = 1.6;

/**
 * `GroundFinger` 를 감싸는 drei `Html` 바깥 상자에 거는 클래스.
 *
 * drei 의 `pointerEvents` prop 은 `transform` 모드에서만 먹는다. 이 시범은
 * `transform` 없이 쓰므로 그 prop 은 아무 일도 안 하고, 감싸는 상자가
 * 기본값(auto)으로 남아 손가락 위를 누른 클릭을 가로챈다.
 */
export const GROUND_FINGER_WRAPPER = styles.passThrough;

export default ViewGuide;
