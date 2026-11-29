import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * 처음 온 사람에게 보여 주는 안내. 순서대로 뜬다.
 *
 *   zoom     휠·핀치로 다른 시기로 넘어간다
 *   card     아래 카드를 누르면 이야기가 열린다
 *   genaimo  젠아이모에서 바닥·캐릭터를 누를 수 있다
 */
export type GuideStep = "zoom" | "card" | "genaimo";

type GuideStore = {
  done: Record<GuideStep, boolean>;
  /** 안내대로 해 봤거나 닫았다. 다시 띄우지 않는다. */
  complete: (step: GuideStep) => void;
};

export const useGuideStore = create<GuideStore>()(
  persist(
    (set) => ({
      done: { zoom: false, card: false, genaimo: false },
      complete: (step) =>
        set((state) =>
          state.done[step] ? state : { done: { ...state.done, [step]: true } }
        ),
    }),
    // 한 번 본 사람에게 매번 띄우면 그때부터는 방해다.
    { name: "mrchu.guide" }
  )
);
