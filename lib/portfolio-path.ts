export function portfolioPath(path: string) {
  const base = process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH || "";
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const [pathname, suffix = ""] = path.split(/(?=[?#])/);
  const route = pathname === "/" || /\.[a-zA-Z0-9]+$/.test(pathname) || pathname.endsWith("/") ? pathname : pathname + "/";
  return base + route + suffix;
}
