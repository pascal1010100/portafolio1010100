import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import mandalas from "../../../../public/images/mandalas.png";
import nativa from "../../../../public/images/nativa-market.png";
import narrative from "../../../../public/images/opennarrative.png";
const selection = [{slug:"mandalas-hostal",image:mandalas},{slug:"nativa-market",image:nativa},{slug:"open-narrative",image:narrative}];
import ContinuumRenderer from "./ContinuumRenderer";
import ContinuumContactForm from "./ContinuumContactForm";

export default function ContinuumHome(){
 return (
 <main id="top" className="bg-[#030609] text-[#edf4f7]">
 <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#edf4f7] focus:px-4 focus:py-3 focus:text-[#030609]">Skip to main content</a>
 <ContinuumRenderer />
 <div className="relative isolate">
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_12%,#172631_0%,transparent_24%),radial-gradient(ellipse_at_0%_62%,#181827_0%,transparent_25%)] opacity-40"/>
 <section id="selected-work" aria-labelledby="work-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 pb-24 pt-20 sm:pb-32 sm:pt-32">
 <div className="mb-12 grid items-end gap-6 sm:mb-16 lg:grid-cols-[1.6fr_1fr]">
 <div><p className="mb-6 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">02 — SELECTED WORK</p><h2 id="work-title" className="max-w-[12ch] text-balance text-[clamp(2.8rem,6.5vw,6.5rem)] font-medium leading-[1.02] tracking-[-.055em]">From thought to form<span className="text-[#8ecedc]">.</span></h2></div>
 <p className="max-w-[34ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base lg:justify-self-end">Digital experiences built around real businesses and real needs.</p>
 </div>
 <div aria-hidden="true" className="mb-14 h-px bg-gradient-to-r from-transparent via-[#8ecedc]/60 to-transparent sm:mb-24"/>
 <div className="grid gap-y-16 sm:gap-y-24 lg:gap-y-32">
 {selection.map((item,index)=>{const project=projects.find(p=>p.slug===item.slug);if(!project)return null;return <article key={item.slug}>
 <Link href={`/projects/${project.slug}`} className="group grid min-w-0 items-center gap-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 lg:grid-cols-12 lg:gap-10">
 <div className={`min-w-0 lg:col-span-8 ${index%2===0?"lg:col-start-5 lg:row-start-1":"lg:col-start-1 lg:row-start-1"}`}>
 <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#0b151e] transition-colors duration-500 group-hover:border-[#8ecedc]/40"><Image src={item.image} alt={project.imageAlt} sizes="(min-width: 1024px) 59vw, 88vw" className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.015]"/></div>
 </div>
 <div className={`min-w-0 border-b border-white/15 pb-7 lg:col-span-4 lg:pb-10 ${index%2===0?"lg:col-start-1 lg:row-start-1":"lg:col-start-9 lg:row-start-1"}`}>
 <p className="mb-4 text-[11px] font-medium tracking-[.15em] text-[#8ecedc]"><span className="mr-3 tabular-nums text-[#edf4f7]">{String(index+1).padStart(2,"0")}</span><span aria-hidden="true" className="mr-3 text-white/30">/</span>{project.category}</p>
 <h3 className="text-[clamp(1.8rem,3.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-.045em]">{project.title}</h3>
 <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base">{project.description}</p>
 <span className="mt-8 inline-flex min-h-11 items-center gap-4 border-b border-[#8ecedc]/30 pb-1 text-xs font-medium tracking-[.12em] text-[#c5dce4] transition-colors group-hover:border-[#8ecedc] group-hover:text-white">CASE STUDY <span aria-hidden="true" className="text-lg text-[#8ecedc] motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1">↗</span></span>
 </div>
 </Link></article>})}
 </div>
 <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-6 sm:mt-24">
 <span className="text-[11px] font-medium tracking-[.15em] text-[#a0b5bf]">SELECTED PROJECTS / 003</span>
 <Link href="/projects" className="inline-flex min-h-11 items-center gap-4 text-sm text-[#c5dce4] hover:text-white focus-visible:outline focus-visible:outline-2">Explore all work <span aria-hidden="true">↗</span></Link>
 </div>
 </section>
 <section id="expertise" aria-labelledby="expertise-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 border-t border-white/10 py-24 sm:py-36">
 <p className="mb-8 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">03 — EXPERTISE</p>
 <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
 <div><h2 id="expertise-title" className="max-w-[12ch] text-balance text-[clamp(2.8rem,5.5vw,5.5rem)] font-medium leading-[1.02] tracking-[-.055em]">Design. Engineering. Systems<span className="text-[#8ecedc]">.</span></h2><p className="mt-6 max-w-[36ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base">From the first idea to the working product, design and technology serve the same purpose.</p></div>
 <div id="services" className="scroll-mt-8 border-t border-white/15">
 {[
 {title:"Digital experiences",service:"Conversion Launch",cases:[["Mandalas Hostal: Direct Cloudbeds booking journeys","mandalas-hostal"],["GuateRaw Travel: Live landing page with verified booking options","guateraw-travel"]],description:"Commercial websites and interfaces that communicate clearly, reflect the business and make it easier to take the next step."},
 {title:"Product engineering",service:"Product MVP",cases:[["Nativa Market: Public ecommerce demo with catalogue, cart, and checkout","nativa-market"],["Open Narrative: Public SaaS editor with analysis and access flows","open-narrative"]],description:"Focused web MVPs that turn an idea into a usable product, with a clear scope and a foundation for future development."},
 {title:"Operational systems",service:"Operations Flow",cases:[["Not Your Money Laundry: Guided request-to-WhatsApp workflow","not-your-money-laundry"],["Mandalas Hostal: Read-only Cloudbeds operations integration","mandalas-hostal"]],description:"Web tools that support everyday business workflows, reduce unnecessary manual work and connect the right information."}
 ].map((capability,index)=><article key={capability.title} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-white/15 py-7 sm:gap-6 sm:py-9"><span className="pt-1 text-[10px] tracking-[.15em] text-[#8ecedc]">{String(index+1).padStart(2,"0")}</span><div><h3 className="text-2xl font-medium leading-[1.15] tracking-[-.035em] sm:text-3xl">{capability.title}</h3><p className="mt-3 max-w-[48ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base">{capability.description}</p><h4 className="mt-6 text-xs font-medium tracking-wide text-[#8ecedc]">{capability.service}</h4><ul aria-label={`${capability.service} relevant case studies`} className="mt-2 divide-y divide-white/10">{capability.cases.map(([label,slug])=><li key={slug}><Link href={`/projects/${slug}`} className="flex min-h-11 items-center justify-between gap-3 py-3 text-sm leading-relaxed text-[#b1c1ca] hover:text-white focus-visible:outline focus-visible:outline-2"><span>{label}</span><span aria-hidden="true" className="shrink-0 text-[#8ecedc]">↗</span></Link></li>)}</ul></div></article>)}
 </div>
 </div>
 </section>
 <section id="philosophy" aria-labelledby="philosophy-title" className="relative isolate overflow-hidden border-t border-white/10 py-28 sm:py-40">
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_100%,#172631_0%,transparent_60%)] opacity-60"/>
 <div className="mx-auto w-[88%] max-w-[1440px]">
 <p className="mb-12 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">04 — PHILOSOPHY</p>
 <h2 id="philosophy-title" className="max-w-[19ch] text-balance text-[clamp(2.6rem,6vw,6rem)] font-medium leading-[1.06] tracking-[-.055em]">Every detail should have a reason<span className="text-[#8ecedc]">.</span></h2>
 <div aria-hidden="true" className="my-10 h-px max-w-xl bg-gradient-to-r from-[#8ecedc]/60 via-[#8f87b3]/30 to-transparent sm:my-14"/>
 <div className="grid gap-6 lg:grid-cols-2">
 <p className="max-w-[40ch] text-base leading-relaxed text-[#b1c1ca] sm:text-lg">Good design begins with understanding what matters. Technology gives that understanding a tangible form.</p>
 <p className="max-w-[44ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base lg:justify-self-end">As an independent practice, Pascal.dev brings design and development together, with direct communication and attention to the details that make a product useful, coherent and lasting.</p>
 </div>
 </div>
 </section>
 <section id="contact" aria-labelledby="contact-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 border-t border-white/15 py-24 sm:py-32">
 <p className="mb-8 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">05 — START A CONVERSATION</p>
 <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
 <h2 id="contact-title" className="max-w-[14ch] text-balance text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[1.05] tracking-[-.055em]">What shall we build<span className="text-[#8ecedc]">?</span></h2>
 <div><p className="mb-7 max-w-[38ch] text-base leading-relaxed text-[#b1c1ca]">Tell me what you need to launch, improve, or simplify. Let&apos;s discuss the goal and the right next step.</p>
 <a href="https://wa.me/50242900009" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-8 border-b border-[#8ecedc] py-3 text-lg hover:text-[#8ecedc] focus-visible:outline focus-visible:outline-2">Start a conversation <span aria-hidden="true">↗</span></a>
 <p className="mt-4 text-xs text-[#a0b5bf]">Direct contact via WhatsApp: <a href="https://wa.me/50242900009" className="underline underline-offset-4">+502 4290 0009</a>.</p></div>
 </div>
 <div className="mt-14 max-w-2xl border-t border-white/15 pt-10"><ContinuumContactForm /></div>
 </section>
 <footer className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-5 border-t border-white/15 py-8 text-xs text-[#a0b5bf]">
 <span>Pascal.dev — Independent digital studio</span><Link href="#top" className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline focus-visible:outline-2">Back to top ↑</Link><Link href="/hiring" className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline focus-visible:outline-2">Hiring</Link><a href="https://www.linkedin.com/in/josema-aguilar-dev" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline focus-visible:outline-2">LinkedIn ↗</a>
 </footer>
 </div>
 </main>
 );
}
