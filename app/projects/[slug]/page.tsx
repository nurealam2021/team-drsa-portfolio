import DRSACentralGISOverview from "@/components/DRSACentralGISOverview";
import Link from "next/link";
import Image from "@/components/PortfolioImage";
import { notFound } from "next/navigation";
import DetailShell from "@/components/DetailShell";
import { getSiteContent } from "@/lib/public-content";
export const dynamicParams = false;
export async function generateStaticParams() {
  const c = await getSiteContent();
  const result = (c.projects.filter(x => x.status === "published")).map(x => ({ slug: x.slug }));
  return result.length ? result : [{ slug: "not-published" }];
}

export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) { const {slug}=await params; const c=await getSiteContent(); const x=c.projects.find(i=>i.slug===slug&&i.status==="published"); return x?{title:`${x.title} | Team DRSA`,description:x.description}:{title:"Project Not Found | Team DRSA"}; }
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const c=await getSiteContent();const x=c.projects.find(i=>i.slug===slug&&i.status==="published");if(!x)notFound();return <DetailShell eyebrow={x.sector} title={x.title} description={x.tagline || x.description} backHref="/#projects" backLabel="Back to projects"><div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]"><Image src={x.image} alt={x.title} width={1600} height={900} className="h-auto max-h-[720px] w-full bg-zinc-950 object-contain" /><p className="border-t border-white/10 bg-zinc-950 px-7 py-3 text-sm text-zinc-400">Illustrative project visualization; not an actual application screenshot. Displayed figures are fictional.</p><div className="p-7"><h2 className="text-2xl font-semibold">Project overview</h2>{x.slug === "drsa-central-gis" ? <DRSACentralGISOverview /> : <p className="mt-4 max-w-3xl leading-8 text-zinc-300">{x.description}</p>}<Link href="/#contact" className="mt-6 inline-flex rounded-xl bg-[#C1121F] px-5 py-3 text-sm font-bold">Contact Team DRSA</Link></div></div></DetailShell>}
