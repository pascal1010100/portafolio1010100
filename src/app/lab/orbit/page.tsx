import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import OrbitScene from "./OrbitScene";
import styles from "./orbit.module.css";
import mandalas from "../../../../public/images/mandalas.png";
import nativa from "../../../../public/images/nativa-market.png";
import laundry from "../../../../public/images/not-your-money-laundry.png";

export const metadata: Metadata = {
  title: "Orbit — Pascal.dev",
  description: "Websites, online stores and business tools designed around the way you work.",
  robots: { index: false, follow: false },
};

const work = [
  { name: "Mandalas Hostal", goal: "Help guests book directly.", image: mandalas, alt: "Mandalas Hostal website", href: "/projects/mandalas-hostal", status: "Hospitality website", tone: "water" },
  { name: "Nativa Market", goal: "Make shopping online easy.", image: nativa, alt: "Nativa Market online store demo", href: "/projects/nativa-market", status: "Online store · Demo", tone: "earth" },
  { name: "Not Your Money Laundry", goal: "Make service requests simpler.", image: laundry, alt: "Laundry service request application", href: "/projects/not-your-money-laundry", status: "Business application · MVP", tone: "violet" },
];

export default function OrbitPage() {
  return (
    <main className={styles.page} id="top">
      <a className={styles.skip} href="#intro">Skip to content</a>
      <header className={styles.header}>
        <Link className={styles.mark} href="#top" aria-label="Pascal.dev home">pascal<span>.</span>dev</Link>
        <nav aria-label="Main navigation">
          <Link href="#work">Work</Link>
          <Link href="#contact">Let’s talk <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>
      <div className={styles.zone} data-orbit-zone>
        <section id="intro" className={styles.hero} aria-labelledby="orbit-title" tabIndex={-1}>
          <p className={styles.label}>Independent digital studio</p>
          <h1 id="orbit-title">Make your<br/>next idea<br/>real<span>.</span></h1>
          <p className={styles.lead}>Websites, online stores and business tools. Designed around the way you work.</p>
          <Link className={styles.primary} href="#contact">Tell us your idea <span aria-hidden="true">↗</span></Link>
          <Link className={styles.discover} href="#possibilities">Discover what’s possible <span aria-hidden="true">↓</span></Link>
        </section>
        <OrbitScene/>
        <section id="possibilities" className={styles.possibilities} aria-labelledby="possibilities-title">
          <p className={styles.label}>Made for real businesses</p>
          <h2 id="possibilities-title">Good technology<br/>feels simple.</h2>
          <div className={styles.services}>
            <p><strong>Be found.</strong> Websites that welcome customers.</p>
            <p><strong>Sell online.</strong> Stores that make buying easier.</p>
            <p><strong>Work smarter.</strong> Tools for your everyday business.</p>
          </div>
          <Link className={styles.discover} href="#work">See what we’ve made <span aria-hidden="true">↓</span></Link>
        </section>
      </div>
      <section id="work" className={styles.work} aria-labelledby="work-title">
        <div className={styles.workHeading}><p className={styles.label}>Selected work</p><h2 id="work-title">Ideas in<br/>the real world<span>.</span></h2></div>
        <div className={styles.projectGrid}>
          {work.map((project, index) => (
            <article key={project.name} className={styles.project} data-tone={project.tone} data-featured={index === 0 ? "true" : undefined}>
              <Link href={project.href} className={styles.projectLink}>
                <div className={styles.projectArt}>
                  <div className={styles.projectGlow} aria-hidden="true"/>
                  <Image src={project.image} alt={project.alt} className={styles.projectImage} sizes={index === 0 ? "(min-width: 1000px) 70vw, 92vw" : "(min-width: 800px) 45vw, 92vw"}/>
                  <span className={styles.projectArrow} aria-hidden="true">↗</span>
                </div>
                <div className={styles.projectCaption}>
                  <div><p>{project.status}</p><h3>{project.name}</h3></div>
                  <span>{project.goal}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <Link href="/projects" className={styles.allWork}>More projects <span aria-hidden="true">↗</span></Link>
      </section>
      <section id="contact" className={styles.contact} aria-labelledby="contact-title">
        <div className={styles.contactRing} aria-hidden="true"/>
        <div className={styles.contactContent}>
          <p className={styles.label}>Let’s make something</p>
          <h2 id="contact-title">It starts with<br/>a conversation<span>.</span></h2>
          <p>Tell us about your business. No technical plan needed.</p>
          <a href="https://wa.me/50242900009" target="_blank" rel="noopener noreferrer" className={styles.primary}>Talk on WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <footer className={styles.footer}><span>Pascal.dev · Guatemala / Worldwide</span><Link href="/hiring">Hiring</Link><Link href="#top">Back to top ↑</Link></footer>
    </main>
  );
}
