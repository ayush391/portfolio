import {
  animated,
  type AnimationProps,
  config,
  useInView,
  useSpring,
} from "@react-spring/web";
import { useFirstLoad } from "./use-first-load";

const AnimatedDiv = animated.div as any;

interface SlideProps extends AnimationProps {
  direction?: "up" | "down";
  children: React.ReactNode;
}

export default function SlideUp({
  direction = "up",
  children,
  ...props
}: SlideProps) {
  const [ref, inView] = useInView({ once: true });
  const firstLoad = useFirstLoad();
  const d = direction === "up" ? 1 : -1;

  const hidden = { y: 50 * d, opacity: 0 };
  const shown = { y: 0, opacity: 1 };

  const style = useSpring({
    from: firstLoad ? hidden : shown,
    to: !firstLoad || inView ? shown : hidden,
    config: { ...config.gentle },
    ...props,
  });

  return (
    <div ref={ref}>
      <AnimatedDiv
        style={style}
        // The server sends this hidden, so show it when no script will.
        className="[@media(scripting:none)]:!transform-none [@media(scripting:none)]:!opacity-100"
      >{children}</AnimatedDiv>
    </div>
  );
}
