import Link from "next/link";
import ContinuumRenderer from "./ContinuumRenderer";
import ContinuumContactForm from "./ContinuumContactForm";
import styles from "./ContinuumHome.module.css";
import ServiceExperience from "./ServiceExperience";
import ProjectExperience from "./ProjectExperience";
import ContinuumExperience from "./ContinuumExperience";
import ContinuumNavigation from "./ContinuumNavigation";

export default function ContinuumHome(){
 return (
 <ContinuumExperience className={`${styles.portfolio} bg-[#030609] text-[#edf4f7]`}>
 <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#edf4f7] focus:px-4 focus:py-3 focus:text-[#030609]">Skip to main content</a>
 <ContinuumNavigation />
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
 <div className={`${styles.serviceIntro} grid items-end gap-4 lg:grid-cols-[1.6fr_1fr]`}>
 <div><p className="mb-6 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">03 — SELECTED WORK</p><h2 id="work-title" className="max-w-[22ch] text-balance text-[clamp(1.8rem,3.8vw,3.5rem)] font-medium leading-[1.02] tracking-[-.055em]">See what we build<span className="text-[#8ecedc]">.</span></h2></div>
 <p className="max-w-[34ch] text-[15px] leading-[1.75] text-[#b1c1ca] sm:text-base lg:justify-self-end">Explore real projects and see how they solve different needs.</p>
 </div>
 <ProjectExperience />
 <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-6 sm:mt-12">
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
 <p className="mb-7 mt-6 max-w-[38ch] text-base leading-relaxed text-[#b1c1ca]">Tell me what you want to improve. We can work out the technology together.</p>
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
