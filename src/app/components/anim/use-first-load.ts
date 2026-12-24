import { useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True for components on the page the visitor landed on, false for anything
 * mounted by a later navigation. Entrance animations only play when it is true.
 */
export function useFirstLoad() {
  const hydrating = useSyncExternalStore(
    subscribe,
    () => false,
    () => true,
  );
  return useState(hydrating)[0];
}
