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
import ServiceExperience from "./ServiceExperience";
import ContinuumExperience from "./ContinuumExperience";

export default function ContinuumHome(){
 return (
 <ContinuumExperience className={`${styles.portfolio} bg-[#030609] text-[#edf4f7]`}>
 <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#edf4f7] focus:px-4 focus:py-3 focus:text-[#030609]">Skip to main content</a>
 <ContinuumRenderer />
 <div className={styles.journey}>
 <div aria-hidden="true" className={styles.atmosphere}/>
 <div aria-hidden="true" className={styles.spine}><div data-journey-progress className={styles.spineLight}/></div>
 <section id="expertise" aria-labelledby="expertise-title" className={`${styles.chapter} mx-auto w-[88%] max-w-[1440px] scroll-mt-8 pb-20 pt-12 sm:pb-28 sm:pt-16`}>
 <div className={styles.serviceIntro}>
 <p className="mb-5 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">02 — SERVICES</p>
 <h2 id="expertise-title" className="max-w-[28ch] text-balance text-[clamp(1.8rem,3.8vw,3.5rem)] font-medium leading-[1.04] tracking-[-.055em]">What can we do for your business<span className="text-[#8ecedc]">?</span></h2>
 </div>
 <ServiceExperience />
 </section>
 <section id="selected-work" aria-labelledby="work-title" className={`${styles.chapter} mx-auto w-[88%] max-w-[1440px] scroll-mt-8 border-t border-white/10 pb-20 pt-20 sm:pb-28 sm:pt-28`}>
 <div className="mb-12 grid items-end gap-6 sm:mb-16 lg:grid-cols-[1.6fr_1fr]">
 <div><p className="mb-6 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">03 — SELECTED WORK</p><h2 id="work-title" className="max-w-[12ch] text-balance text-[clamp(2.8rem,6.5vw,6.5rem)] font-medium leading-[1.02] tracking-[-.055em]">See what we build<span className="text-[#8ecedc]">.</span></h2></div>
 <p className="max-w-[34ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base lg:justify-self-end">Real websites and applications you can explore.</p>
 </div>
 <div aria-hidden="true" className={`${styles.horizon} mb-14 sm:mb-24`}/>
 <div className="grid gap-y-14 sm:gap-y-20 lg:gap-y-24">
 {selection.map((item,index)=>{const project=projects.find(p=>p.slug===item.slug);if(!project)return null;return <article key={item.slug}>
 <Link href={`/projects/${project.slug}`} data-continuum-action="project" className="group grid min-w-0 items-center gap-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 lg:grid-cols-12 lg:gap-10">
 <div data-project-visual className={`${styles.projectVisual} min-w-0 lg:col-span-8 ${index%2===0?"lg:col-start-5 lg:row-start-1":"lg:col-start-1 lg:row-start-1"}`}>
 <div className={styles.projectFrame}><div className={styles.projectScreen}><Image src={item.image} alt={project.imageAlt} sizes="(min-width: 1024px) 59vw, 88vw" className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.015]"/></div></div>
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
 <Link href="/projects" data-continuum-action="quiet" className="inline-flex min-h-11 items-center gap-4 text-sm text-[#c5dce4] hover:text-white focus-visible:outline focus-visible:outline-2">View all projects <span aria-hidden="true" data-continuum-icon>↗</span></Link>
 </div>
 </section>
 <section id="philosophy" aria-labelledby="philosophy-title" className={`${styles.processChapter} relative isolate border-t border-white/10 py-20 sm:py-28`}>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_100%,#172631_0%,transparent_60%)] opacity-60"/>
 <div className={`${styles.chapter} mx-auto w-[88%] max-w-[1440px]`}>
 <p className="mb-5 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">04 — HOW I WORK</p>
 <h2 id="philosophy-title" className="max-w-[19ch] text-balance text-[clamp(2.5rem,5vw,5.5rem)] font-medium leading-[1.04] tracking-[-.055em]">From your idea to launch<span className="text-[#8ecedc]">.</span></h2>
 <ol className={`${styles.process} mt-10 grid gap-6 sm:mt-14 lg:grid-cols-3 lg:gap-10`}>
 {[["Talk","We discuss your business and what you want to improve."],["Build","I design and develop the solution, keeping you involved."],["Launch","We review the result and get it ready for people to use."]].map(([title,description],index)=><li key={title} className={`${styles.processStep} relative border-t border-white/20 pt-5`}>
 <span aria-hidden="true" className="absolute -top-[4px] left-0 h-[7px] w-[7px] rounded-full bg-[#8ecedc] shadow-[0_0_12px_#8ecedc]"/>
 <p className="mb-3 text-[11px] tracking-[.15em] text-[#8ecedc]">{String(index+1).padStart(2,"0")}</p>
 <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
 <p className="mt-3 max-w-[31ch] text-[15px] leading-relaxed text-[#b1c1ca]">{description}</p>
 </li>)}
 </ol>
 </div>
 </section>
 <section id="contact" aria-labelledby="contact-title" className={`${styles.chapter} ${styles.contactChapter} mx-auto w-[88%] max-w-[1440px] scroll-mt-8 border-t border-white/15 py-24 sm:py-32`}>
 <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
 <div><p className="mb-8 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">05 — CONTACT</p>
 <h2 id="contact-title" className="max-w-[14ch] text-balance text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[1.05] tracking-[-.055em]">Let&apos;s talk about your idea<span className="text-[#8ecedc]">.</span></h2>
 <p className="mb-7 mt-6 max-w-[38ch] text-base leading-relaxed text-[#b1c1ca]">No technical plan needed. Tell me what you want to do.</p>
 <a href="https://wa.me/50242900009" target="_blank" rel="noopener noreferrer" data-continuum-action="primary" className="inline-flex min-h-12 items-center gap-6 px-5 py-3 text-base">Chat on WhatsApp <span aria-hidden="true" data-continuum-icon>↗</span></a>
 <p className="mt-4 text-xs text-[#a0b5bf]">WhatsApp: <a href="https://wa.me/50242900009" className="underline underline-offset-4">+502 4290 0009</a>.</p></div>
 <div className={styles.contactPanel}><ContinuumContactForm /></div>
 </div>
 </section>
 <footer className="mx-auto flex w-[88%] max-w-[1440px] flex-wrap items-center justify-between gap-5 border-t border-white/15 py-8 text-xs text-[#a0b5bf]">
 <span>Pascal.dev — Independent digital studio</span><Link href="#top" data-continuum-action="quiet" className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline focus-visible:outline-2">Back to top ↑</Link><Link href="/hiring" data-continuum-action="quiet" className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline focus-visible:outline-2">Hiring</Link><a href="https://www.linkedin.com/in/josema-aguilar-dev" data-continuum-action="quiet" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white focus-visible:outline focus-visible:outline-2">LinkedIn ↗</a>
 </footer>
 </div>
 </ContinuumExperience>
 );
}
