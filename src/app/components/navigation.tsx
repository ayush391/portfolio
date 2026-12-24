"use client";

import { useReducedMotion } from "@react-spring/web";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** The part of the Navigation API used here; TypeScript 5.0 has no types for it. */
interface NavigateEvent extends Event {
  navigationType: "push" | "replace" | "reload" | "traverse";
  canIntercept: boolean;
  /** The browser already animated this, e.g. a swipe back on iOS. */
  hasUAVisualTransition?: boolean;
  destination: { url: string; sameDocument: boolean };
  intercept(options: { scroll: "manual"; focusReset: "manual" }): void;
}

/** Last scroll position of each page seen since the document loaded. */
const scrollPositions = new Map<string, number>();

/**
 * Page transitions come from the <ViewTransition>s in the pages. This adds what
 * they need around them: the home page and Back/Forward return to where the
 * visitor was, and Back/Forward animates like a link does.
 *
 * Render it after the pages, so its layout effect runs after the router's own
 * scroll to the top.
 */
export default function Navigation() {
  const pathname = usePathname();
  const renderedPathname = useRef(pathname);
  const traversing = useRef(false);
  // Also makes every react-spring animation jump straight to its end state.
  useReducedMotion();

  useLayoutEffect(() => {
    if (pathname !== renderedPathname.current) {
      renderedPathname.current = pathname;
      if (traversing.current || pathname === "/") {
        window.scrollTo(0, scrollPositions.get(pathname) ?? 0);
      }
      traversing.current = false;
    }
    const savePosition = () => scrollPositions.set(pathname, window.scrollY);
    savePosition();
    window.addEventListener("scroll", savePosition, { passive: true });
    return () => window.removeEventListener("scroll", savePosition);
  }, [pathname]);

  // React skips view transitions for updates made during a popstate event,
  // because the browser restores the scroll position right after it. So take over
  // the scrolling, and hand the event to the router once popstate is over.
  // Registered once: window listeners run in the order they were added, and this
  // one has to stay ahead of the router's.
  useEffect(() => {
    const navigation = (window as { navigation?: EventTarget }).navigation;
    if (!navigation || !("startViewTransition" in document)) return;

    const onNavigate = (e: Event) => {
      const event = e as NavigateEvent;
      // The router updating the history entry it has just rendered.
      if (event.navigationType === "replace") return;
      const destination = new URL(event.destination.url).pathname;
      traversing.current =
        event.navigationType === "traverse" &&
        event.canIntercept &&
        event.destination.sameDocument &&
        !event.hasUAVisualTransition &&
        destination !== window.location.pathname &&
        scrollPositions.has(destination);
      if (traversing.current) {
        event.intercept({ scroll: "manual", focusReset: "manual" });
      }
    };
    const onPopState = (event: PopStateEvent) => {
      if (!event.isTrusted || !traversing.current) return;
      event.stopImmediatePropagation();
      const { state } = event;
      setTimeout(() =>
        window.dispatchEvent(new PopStateEvent("popstate", { state })),
      );
    };

    navigation.addEventListener("navigate", onNavigate);
    window.addEventListener("popstate", onPopState);
    return () => {
      navigation.removeEventListener("navigate", onNavigate);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  return null;
}
