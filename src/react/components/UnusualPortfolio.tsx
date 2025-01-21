import { FC } from "react";
import { cn } from "../lib/cn";

type UnusualPortfolioProps = {
  className?: string;
};

export const UnusualPortfolio: FC<UnusualPortfolioProps> = ({ className }) => {
  return (
    <img
      src="/assets/unusual-portfolio.png"
      alt="Pixelated portfolio"
      className={cn("w-[568px] h-[328px]", className)}
    />
  );
};
