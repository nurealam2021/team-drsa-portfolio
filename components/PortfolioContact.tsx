import { Phone, MessageCircle, ExternalLink, ArrowRight } from "lucide-react";
import { portfolioContact as contact } from "@/lib/portfolio-config";

export default function PortfolioContact() {
  const channels = [
    {title:"Phone",detail:contact.phone,href:"tel:"+contact.phone,icon:Phone,style:"text-red-400 bg-red-500/10",external:false},
    {title:"WhatsApp",detail:"Start a conversation",href:"https://wa.me/"+contact.whatsapp,icon:MessageCircle,style:"text-emerald-400 bg-emerald-500/10",external:true},
    {title:"LinkedIn",detail:"Connect with Team DRSA",href:contact.linkedin,icon:ExternalLink,style:"text-sky-400 bg-sky-500/10",external:true},
  ];
  return <section id="contact" className="scroll-mt-28 border-t border-white/10 bg-[#111] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
    <span id="consultation" className="scroll-mt-28"/><span id="quick-contact" className="scroll-mt-28"/>
    <div className="mx-auto max-w-7xl">
      <p className="text-sm font-black uppercase tracking-[0.25em] text-[#e2444e]">Get in touch</p>
      <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Connect with Team DRSA.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{channels.map(({title,detail,href,icon:Icon,style,external})=><a key={title} href={href} target={external?"_blank":undefined} rel={external?"noopener noreferrer":undefined} className="group flex min-h-28 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><span className={"grid size-12 shrink-0 place-items-center rounded-xl "+style}><Icon className="size-6" aria-hidden="true"/></span><span className="min-w-0 flex-1"><span className="block text-lg font-semibold">{title}</span><span className="mt-1 block break-words text-sm text-zinc-400">{detail}</span></span><ArrowRight className="size-5 shrink-0 text-zinc-400 group-hover:text-white" aria-hidden="true"/></a>)}</div>
    </div>
  </section>;
}
