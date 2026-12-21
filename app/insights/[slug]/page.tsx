import { notFound } from "next/navigation";
import DetailShell from "@/components/DetailShell";
import { getSiteContent } from "@/lib/public-content";
export const dynamicParams = false;
export async function generateStaticParams() {
  const c = await getSiteContent();
  const result = (c.insights.filter(x => x.status === "published")).map(x => ({ slug: x.slug }));
  return result.length ? result : [{ slug: "not-published" }];
}

export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const c=await getSiteContent();const x=c.insights.find(i=>i.slug===slug&&i.status==="published");if(!x)notFound();return <DetailShell eyebrow={x.category} title={x.title} description={x.summary} backHref="/#insights" backLabel="Back to insights"><article className="max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10"><p className="text-sm font-semibold text-zinc-500">Published {new Date(x.publishedAt).toLocaleDateString("en",{year:"numeric",month:"long",day:"numeric"})}</p><p className="mt-6 text-lg leading-9 text-zinc-300">{x.summary}</p><p className="mt-6 leading-8 text-zinc-400">Follow Team DRSA for more insights on secure technology and engineering.</p></article></DetailShell>}
