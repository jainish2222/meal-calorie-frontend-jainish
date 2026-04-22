"use client";

import dynamic from "next/dynamic";
import { memo } from "react";
import type { FC } from "react";

const Lottie = dynamic(() => import("lottie-react"), {
  ssr: false,
});

type Props = {
  animationData: object;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
};

const LottieSection: FC<Props> = ({
  animationData,
  loop = true,
  autoplay = true,
  className,
}) => {
  return (
    <div
      className={`relative w-full max-w-lg ${className ?? ""}`}
      aria-hidden="true"
    >
      <Lottie
        animationData={animationData}
        loop={loop}
        autoplay={autoplay}
        className="h-full w-full"
      />
    </div>
  );
};

export default memo(LottieSection);