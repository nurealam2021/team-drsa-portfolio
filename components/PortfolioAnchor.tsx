import type { ComponentProps } from "react";
import { portfolioPath } from "@/lib/portfolio-path";
export default function PortfolioAnchor({ href, ...props }: ComponentProps<"a">) {
  return <a {...props} href={href ? portfolioPath(href) : undefined}/>;
}
