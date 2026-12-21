import Image, { type ImageProps } from "next/image";
import { portfolioPath } from "@/lib/portfolio-path";
export default function PortfolioImage(props: ImageProps) {
  return <Image {...props} alt={props.alt} src={typeof props.src==="string" ? portfolioPath(props.src) : props.src}/>;
}
