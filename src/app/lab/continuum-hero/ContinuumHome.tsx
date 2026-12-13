import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import mandalas from "../../../../public/images/mandalas.png";
import nativa from "../../../../public/images/nativa-market.png";
import narrative from "../../../../public/images/opennarrative.png";
const selection = [
 {slug:"mandalas-hostal",image:mandalas,benefit:"Make booking a stay easier",summary:"One website for two hostels, with a clear path to book directly.",type:"Hospitality"},
 {slug:"nativa-market",image:nativa,benefit:"Make shopping online easier",summary:"A store demo where customers can browse products, build a cart and review their order.",type:"Online store · Demo"},
 {slug:"open-narrative",image:narrative,benefit:"Turn an idea into a usable product",summary:"A writing tool that helps people analyze and refine their drafts.",type:"Web application"}
];
import ContinuumRenderer from "./ContinuumRenderer";
import ContinuumContactForm from "./ContinuumContactForm";
import styles from "./continuum-atmosphere.module.css";
import gallery from "./continuum-gallery.module.css";
import GalleryMotion from "./GalleryMotion";
import BusinessJourneys from "./BusinessJourneys";

export default function ContinuumHome(){
 return (
 <main id="top" className="bg-[#030609] text-[#edf4f7]">
 <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#edf4f7] focus:px-4 focus:py-3 focus:text-[#030609]">Skip to main content</a>
 <ContinuumRenderer />
 <div className="relative isolate">
 <div aria-hidden="true" className={styles.atmosphere}/>
 <BusinessJourneys />
 <section id="selected-work" aria-labelledby="work-title" className={gallery.exhibition}>
 <div className={gallery.intro}>
 <p className={gallery.eyebrow}>REAL PROJECTS</p>
 <h2 id="work-title" className={gallery.introTitle}>See what we build<span>.</span></h2>
 <div className={gallery.introBottom}><p>Real examples of websites, stores and applications.</p><span aria-hidden="true"></span></div>
 </div>
 <GalleryMotion className={gallery.track}>
 {selection.map((item,index)=>{const project=projects.find(p=>p.slug===item.slug);if(!project)return null;return <article key={item.slug} id={`exhibit-${item.slug}`} data-gallery-chapter data-tone={index} className={gallery.chapter}>
 <div className={gallery.stage}>
 <div aria-hidden="true" className={gallery.ambient}/>
 <div aria-hidden="true" className={gallery.number}>{String(index+1).padStart(2,"0")}</div>
 <div className={gallery.stageHeader}><span>{item.type}</span><span>{String(index+1).padStart(2,"0")} — 03</span></div>
 <Link href={`/projects/${project.slug}`} className={gallery.screenLink} aria-label={`View ${project.title} case study`}>
 <div className={gallery.screen}><Image src={item.image} alt={project.imageAlt} sizes="(min-width: 1440px) 1050px, (min-width: 900px) 75vw, 94vw" className={gallery.image}/></div>
 <span aria-hidden="true" className={gallery.screenArrow}>↗</span>
 </Link>
 <div className={gallery.stageCaption}>
 <div><p className={gallery.category}>{item.benefit}</p><h3 className={gallery.projectTitle}>{project.title}</h3></div>
 <div className={gallery.projectDetails}><p>{item.summary}</p><Link href={`/projects/${project.slug}`} className={gallery.caseLink}>See project <span aria-hidden="true">↗</span></Link></div>
 </div>
 <div aria-hidden="true" className={gallery.progress}><i/><i/><i/></div>
 </div></article>})}
 </GalleryMotion>
 <div className={gallery.outro}><span>MORE PROJECTS</span><Link href="/projects">Explore all work <span aria-hidden="true">↗</span></Link></div>
 </section>
 <section id="philosophy" aria-labelledby="philosophy-title" className="mx-auto w-[88%] max-w-[1440px] py-16 sm:py-24">
 <p className="mb-5 text-xs text-[#8ecedc]">HOW WE WORK</p>
 <h2 id="philosophy-title" className="max-w-[19ch] text-balance text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.06] tracking-[-.05em]">From your idea to something real.</h2>
 <div className="mt-8 grid gap-6 sm:grid-cols-3">
 {[
 ["01","We listen","Tell us what you need and what is not working."],
 ["02","We create","We agree on a solution and build it together."],
 ["03","We launch","We help you put it online and keep it working."]
 ].map(([number,title,description])=><div key={number} className="border-t border-[#8ecedc]/30 pt-5"><span className="text-xs text-[#8ecedc]">{number}</span><h3 className="mt-3 text-xl font-medium">{title}</h3><p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-[#b1c1ca]">{description}</p></div>)}
 </div>
 </section>
 <section id="contact" aria-labelledby="contact-title" className="mx-auto w-[88%] max-w-[1440px] scroll-mt-8 border-t border-white/15 py-24 sm:py-32">
 <p className="mb-8 text-[11px] font-medium tracking-[.19em] text-[#8ecedc]">LET’S TALK</p>
 <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
 <h2 id="contact-title" className="max-w-[14ch] text-balance text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[1.05] tracking-[-.055em]">Tell us about your business<span className="text-[#8ecedc]">.</span></h2>
 <div><p className="mb-7 max-w-[38ch] text-base leading-relaxed text-[#b1c1ca]">You don’t need a technical plan. Tell us what you want to improve, and we’ll explore a solution together.</p>
 <a href="https://wa.me/50242900009" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-8 border-b border-[#8ecedc] py-3 text-lg hover:text-[#8ecedc] focus-visible:outline focus-visible:outline-2">Start a conversation <span aria-hidden="true">↗</span></a>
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
