import { animated, config, useSpring } from "@react-spring/web";
import { useState } from "react";

const AnimatedDiv = animated.div as any;

export default function HoverRise({ children }: React.PropsWithChildren) {
  const [show, setShow] = useState<boolean>(false);
  const { y, boxShadow } = useSpring({
    y: show ? -12 : 0,
    boxShadow: show ? "0px 24px 32px #00000033" : "0px 4px 16px #0000001f",
    config: { ...config.default },
  });
  const handleMouseEnter = () => {
    setShow(true);
  };
  const handleMouseLeave = () => {
    setShow(false);
  };

  return (
    <AnimatedDiv
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        y,
        boxShadow,
      }}
      className="rounded-xl "
    >
      {children}
    </AnimatedDiv>
  );
}
