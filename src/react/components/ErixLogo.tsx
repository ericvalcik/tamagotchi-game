import { FC, ReactNode } from "react";
import { cn } from "../lib/cn";

type ErixLogoProps = {
  className?: string;
};

export const ErixLogo: FC<ErixLogoProps> = ({ className }) => {
  return (
    <img
      src="/assets/erix.png"
      alt="Erix Logo"
      className={cn("w-[252px] h-[104px]", className)}
    />
  );
};
