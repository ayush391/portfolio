"use client";

import { inView, type AnimationPlaybackControls } from "motion";
import { useAnimate } from "motion/react-mini";
import { useEffect } from "react";
import { useFirstLoad } from "./use-first-load";

/** Fast away, long settle: for things that arrive. Matches --arrive in globals.css. */
export const ARRIVE = [0.16, 1, 0.3, 1] as const;

type Animate = ReturnType<typeof useAnimate>[1];

interface Arrival {
  /** What has to come into view, inside the element that gets the ref. */
  trigger: string;
  /** The animations, made with the `animate` given and passed HELD. */
  build: (animate: Animate, scope: HTMLElement) => AnimationPlaybackControls[];
  onStart?: () => void;
  /** How far up the screen the trigger has to come, from the bottom, in percent. */
  from?: number;
}

/** Waits at its first keyframe until the section comes into view. */
export const HELD = { autoplay: false, ease: ARRIVE };

/**
 * Plays a section's arrival once, as the visitor first scrolls to it. Only on the
 * page they landed on, and only if the section starts below the screen: nothing
 * already in view jumps, and nothing replays on the way back from a project.
 * Without JavaScript or with reduced motion, everything is simply in place.
 */
export function useArrival<T extends HTMLElement>({
  trigger,
  build,
  onStart,
  from = 18,
}: Arrival) {
  const [scope, animate] = useAnimate<T>();
  const firstLoad = useFirstLoad();

  useEffect(() => {
    const target = scope.current?.querySelector(trigger);
    if (
      !firstLoad ||
      !target ||
      target.getBoundingClientRect().top < window.innerHeight ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const animations = build(animate, scope.current);
    const stop = inView(
      target,
      () => {
        animations.forEach((animation) => animation.play());
        onStart?.();
      },
      { margin: `0px 0px ${-from}% 0px` },
    );
    return () => {
      stop();
      animations.forEach((animation) => animation.cancel());
    };
    // Set up once: the sections don't change after the page loads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return scope;
}
