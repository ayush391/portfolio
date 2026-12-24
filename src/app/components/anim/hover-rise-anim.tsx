import { animated, config, useSpring } from "@react-spring/web";
import { useState } from "react";

const AnimatedDiv = animated.div as any;

interface HoverRiseProps extends React.PropsWithChildren {
  className?: string;
}

export default function HoverRise({
  className = "",
  children,
}: HoverRiseProps) {
  const [show, setShow] = useState<boolean>(false);
  const { y, boxShadow } = useSpring({
    y: show ? -12 : 0,
    boxShadow: show ? "0px 24px 32px #00000033" : "0px 4px 16px #0000001f",
    config: { ...config.default },
  });
  // A tap would lift the card too, and leave it up.
  const handlePointerEnter = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse") setShow(true);
  };
  const handlePointerLeave = () => {
    setShow(false);
  };

  return (
    <AnimatedDiv
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{
        y,
        boxShadow,
      }}
      className={className}
    >
      {children}
    </AnimatedDiv>
  );
}
