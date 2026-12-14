import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import mandalas from "../../../../public/images/mandalas.png";
import nativa from "../../../../public/images/nativa-market.png";
import narrative from "../../../../public/images/opennarrative.png";
const selection = [{slug:"mandalas-hostal",image:mandalas},{slug:"nativa-market",image:nativa},{slug:"open-narrative",image:narrative}];
import ContinuumRenderer from "./ContinuumRenderer";
import ContinuumContactForm from "./ContinuumContactForm";
import styles from "./ContinuumHome.module.css";

export default function ContinuumHome(){
 return (
 <main id="top" className="bg-[#030609] text-[#edf4f7]">
 <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#edf4f7] focus:px-4 focus:py-3 focus:text-[#030609]">Skip to main content</a>
 <ContinuumRenderer />
 <div className="relative isolate">
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_12%,#172631_0%,transparent_24%),radial-gradient(ellipse_at_0%_62%,#181827_0%,transparent_25%)] opacity-40"/>
 <section id="expertise" aria-labelledby="expertise-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 pb-20 pt-20 sm:pb-28 sm:pt-28">
 <div className="mb-10 sm:mb-16">
 <p className="mb-5 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">02 — SERVICES</p>
 <h2 id="expertise-title" className="max-w-[19ch] text-balance text-[clamp(2.5rem,5vw,5.5rem)] font-medium leading-[1.04] tracking-[-.055em]">What can we do for your business<span className="text-[#8ecedc]">?</span></h2>
 </div>
 <div id="services" className="grid scroll-mt-8 border-y border-white/15 lg:grid-cols-3 lg:divide-x lg:divide-white/15">
 {[
 {title:"Reach more customers",service:"Websites and online stores",cases:[["Mandalas Hostal: Direct online bookings","mandalas-hostal"],["GuateRaw Travel: Website with booking options","guateraw-travel"]],description:"Help people find you, book a service or buy online.",symbol:"reach"},
 {title:"Bring your idea to life",service:"Custom web applications",cases:[["Nativa Market: Online store demo","nativa-market"],["Open Narrative: AI writing tool","open-narrative"]],description:"Turn your idea into an application people can use.",symbol:"build"},
 {title:"Simplify your business",service:"Business tools and automation",cases:[["Not Your Money Laundry: Pickup requests via WhatsApp","not-your-money-laundry"],["Mandalas Hostal: Connected reservation and room information","mandalas-hostal"]],description:"Connect your information and reduce repetitive work.",symbol:"connect"}
 ].map((capability,index)=><article key={capability.title} className="group relative flex min-w-0 flex-col border-b border-white/15 py-7 last:border-b-0 sm:py-10 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0">
 <div className="mb-5 flex items-center justify-between">
 <span className="text-[11px] tabular-nums tracking-[.15em] text-[#8ecedc]">{String(index+1).padStart(2,"0")}</span>
 <svg aria-hidden="true" viewBox="0 0 64 36" className="h-9 w-16 text-[#8ecedc]/80 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="1.1">
 {capability.symbol==="reach"?<><circle cx="32" cy="18" r="6"/><circle cx="32" cy="18" r="13" opacity=".65"/><path d="M32 0v5M32 31v5M12 18H3M52 18h9M19 5l4 4M45 31l-4-4M19 31l4-4M45 5l-4 4"/></>:capability.symbol==="build"?<><path d="m32 3 19 10v14L32 35 13 27V13Z M13 13l19 10 19-10M32 23v12"/><path d="m22 8 19 10" opacity=".55"/></>:<><path d="M9 18h17m12 0h17M32 7v5m0 12v5"/><rect x="26" y="12" width="12" height="12" rx="2"/><circle cx="7" cy="18" r="2"/><circle cx="57" cy="18" r="2"/><circle cx="32" cy="5" r="2"/><circle cx="32" cy="31" r="2"/></>}
 </svg>
 </div>
 <h3 className="max-w-[18ch] text-[clamp(1.65rem,2.6vw,2.5rem)] font-medium leading-[1.12] tracking-[-.035em]">{capability.title}</h3>
 <h4 className="mt-3 text-sm font-medium text-[#c5dce4]">{capability.service}</h4>
 <p className="mb-5 mt-2 max-w-[36ch] text-[15px] leading-relaxed text-[#b1c1ca]">{capability.description}</p>
 <ul aria-label={`${capability.service} relevant case studies`} className="mt-auto divide-y divide-white/10 border-t border-white/10">{capability.cases.map(([label,slug])=><li key={slug}><Link href={`/projects/${slug}`} className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm leading-relaxed text-[#b1c1ca] hover:text-white focus-visible:outline focus-visible:outline-2"><span>{label}</span><span aria-hidden="true" className="shrink-0 text-[#8ecedc]">↗</span></Link></li>)}</ul>
 </article>)}
 </div>
 </section>
 <section id="selected-work" aria-labelledby="work-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 border-t border-white/10 pb-20 pt-20 sm:pb-28 sm:pt-28">
 <div className="mb-12 grid items-end gap-6 sm:mb-16 lg:grid-cols-[1.6fr_1fr]">
 <div><p className="mb-6 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">03 — SELECTED WORK</p><h2 id="work-title" className="max-w-[12ch] text-balance text-[clamp(2.8rem,6.5vw,6.5rem)] font-medium leading-[1.02] tracking-[-.055em]">See what we build<span className="text-[#8ecedc]">.</span></h2></div>
 <p className="max-w-[34ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base lg:justify-self-end">Real websites and applications you can explore.</p>
 </div>
 <div aria-hidden="true" className="mb-14 h-px bg-gradient-to-r from-transparent via-[#8ecedc]/60 to-transparent sm:mb-24"/>
 <div className="grid gap-y-14 sm:gap-y-20 lg:gap-y-24">
 {selection.map((item,index)=>{const project=projects.find(p=>p.slug===item.slug);if(!project)return null;return <article key={item.slug}>
 <Link href={`/projects/${project.slug}`} className="group grid min-w-0 items-center gap-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 lg:grid-cols-12 lg:gap-10">
 <div className={`${styles.projectVisual} min-w-0 lg:col-span-8 ${index%2===0?"lg:col-start-5 lg:row-start-1":"lg:col-start-1 lg:row-start-1"}`}>
 <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#0b151e] transition-colors duration-500 group-hover:border-[#8ecedc]/40"><Image src={item.image} alt={project.imageAlt} sizes="(min-width: 1024px) 59vw, 88vw" className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.015]"/></div>
 </div>
 <div className={`min-w-0 border-b border-white/15 pb-7 lg:col-span-4 lg:pb-10 ${index%2===0?"lg:col-start-1 lg:row-start-1":"lg:col-start-9 lg:row-start-1"}`}>
 <p className="mb-4 text-[11px] font-medium tracking-[.15em] text-[#8ecedc]"><span className="mr-3 tabular-nums text-[#edf4f7]">{String(index+1).padStart(2,"0")}</span><span aria-hidden="true" className="mr-3 text-white/30">/</span>{project.category}</p>
 <h3 className="text-[clamp(1.8rem,3.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-.045em]">{project.title}</h3>
 <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base">{project.description}</p>
 <span className="mt-8 inline-flex min-h-11 items-center gap-4 border-b border-[#8ecedc]/30 pb-1 text-xs font-medium tracking-[.12em] text-[#c5dce4] transition-colors group-hover:border-[#8ecedc] group-hover:text-white">VIEW PROJECT <span aria-hidden="true" className="text-lg text-[#8ecedc] motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1">↗</span></span>
 </div>
 </Link></article>})}
 </div>
 <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-6 sm:mt-24">
 <span className="text-[11px] font-medium tracking-[.15em] text-[#a0b5bf]">3 FEATURED PROJECTS</span>
 <Link href="/projects" className="inline-flex min-h-11 items-center gap-4 text-sm text-[#c5dce4] hover:text-white focus-visible:outline focus-visible:outline-2">View all projects <span aria-hidden="true">↗</span></Link>
 </div>
 </section>
 <section id="philosophy" aria-labelledby="philosophy-title" className="relative isolate overflow-hidden border-t border-white/10 py-20 sm:py-28">
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_100%,#172631_0%,transparent_60%)] opacity-60"/>
 <div className="mx-auto w-[88%] max-w-[1440px]">
 <p className="mb-5 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">04 — HOW I WORK</p>
 <h2 id="philosophy-title" className="max-w-[19ch] text-balance text-[clamp(2.5rem,5vw,5.5rem)] font-medium leading-[1.04] tracking-[-.055em]">From your idea to launch<span className="text-[#8ecedc]">.</span></h2>
 <ol className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-3 lg:gap-10">
 {[["Talk","We discuss your business and what you want to improve."],["Build","I design and develop the solution, keeping you involved."],["Launch","We review the result and get it ready for people to use."]].map(([title,description],index)=><li key={title} className="relative border-t border-white/20 pt-5">
 <span aria-hidden="true" className="absolute -top-[4px] left-0 h-[7px] w-[7px] rounded-full bg-[#8ecedc] shadow-[0_0_12px_#8ecedc]"/>
 <p className="mb-3 text-[11px] tracking-[.15em] text-[#8ecedc]">{String(index+1).padStart(2,"0")}</p>
 <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
 <p className="mt-3 max-w-[31ch] text-[15px] leading-relaxed text-[#b1c1ca]">{description}</p>
 </li>)}
 </ol>
 </div>
 </section>
 <section id="contact" aria-labelledby="contact-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 border-t border-white/15 py-24 sm:py-32">
 <p className="mb-8 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">05 — CONTACT</p>
 <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
 <h2 id="contact-title" className="max-w-[14ch] text-balance text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[1.05] tracking-[-.055em]">Let&apos;s talk about your idea<span className="text-[#8ecedc]">.</span></h2>
 <div><p className="mb-7 max-w-[38ch] text-base leading-relaxed text-[#b1c1ca]">No technical plan needed. Tell me what you want to do.</p>
 <a href="https://wa.me/50242900009" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-8 border-b border-[#8ecedc] py-3 text-lg hover:text-[#8ecedc] focus-visible:outline focus-visible:outline-2">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
 <p className="mt-4 text-xs text-[#a0b5bf]">WhatsApp: <a href="https://wa.me/50242900009" className="underline underline-offset-4">+502 4290 0009</a>.</p></div>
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
