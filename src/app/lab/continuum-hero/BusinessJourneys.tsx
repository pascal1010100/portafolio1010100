"use client";

import Link from "next/link";
import Image from "next/image";
import travel from "../../../../public/images/guateraw-travel.png";
import shop from "../../../../public/images/nativa-market.png";
import laundry from "../../../../public/images/not-your-money-laundry.png";
import { useState } from "react";
import styles from "./business-journeys.module.css";

const options = [
  {
    id: "website", title: "Get more customers", kind: "Websites & bookings",
    description: "A website that helps people find you, understand what you offer and get in touch or book.",
    preview: { image: travel, name: "GuateRaw Travel", caption: "Make it easy to find and book an experience.", href: "/projects/guateraw-travel", alt: "Screenshot of the GuateRaw Travel website" },
    cases: [{ name: "Mandalas Hostal — direct bookings", href: "/projects/mandalas-hostal" }, { name: "GuateRaw — travel website", href: "/projects/guateraw-travel" }],
  },
  {
    id: "store", title: "Sell online", kind: "Online stores & apps",
    description: "Give your customers a simple online shopping experience or a tool they can use anywhere.",
    preview: { image: shop, name: "Nativa Market", caption: "Let customers explore products and review their order.", href: "/projects/nativa-market", alt: "Screenshot of the Nativa Market store demo" },
    cases: [{ name: "Nativa Market — store demo", href: "/projects/nativa-market" }, { name: "Open Narrative — web app", href: "/projects/open-narrative" }],
  },
  {
    id: "operations", title: "Simplify daily work", kind: "Business tools & automation",
    description: "Connect the tools you already use, organize requests and reduce repetitive tasks.",
    preview: { image: laundry, name: "Not Your Money Laundry", caption: "Give customers a clear way to request a service.", href: "/projects/not-your-money-laundry", alt: "Screenshot of the laundry service request application" },
    cases: [{ name: "Not Your Money Laundry — service requests", href: "/projects/not-your-money-laundry" }, { name: "Mandalas Hostal — operations", href: "/projects/mandalas-hostal" }],
  },
] as const;

export default function BusinessJourneys() {
  const [active, setActive] = useState(0);
  const option = options[active];
  return (
    <section id="expertise" aria-labelledby="expertise-title" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>HOW WE CAN HELP</p>
        <h2 id="expertise-title" className={styles.heading}>What would you like to do?</h2>
        <div className={styles.layout} id="services">
          <div className={styles.choices} role="group" aria-label="Choose your business goal">
            {options.map((item, index) => (
              <button key={item.id} type="button" aria-pressed={index === active} aria-controls="journey-example" onClick={() => setActive(index)} className={styles.choice}>
                <span className={styles.choiceText}>{item.title}</span><span aria-hidden="true" className={styles.arrow}>↗</span>
              </button>
            ))}
          </div>
          <div className={styles.panel} id="journey-example" aria-live="polite" aria-atomic="true" data-journey={option.id}>
            <div className={styles.scene}>
              <div className={styles.halo} aria-hidden="true"/>
              <Link href={option.preview.href} className={styles.preview} key={option.id} aria-label={`Explore example: ${option.preview.name}`}>
                <div className={styles.windowBar}><span className={styles.windowDots} aria-hidden="true"><i/><i/><i/></span><span>{option.preview.name}</span><span aria-hidden="true">↗</span></div>
                <div className={styles.previewMedia}>
                  <Image src={option.preview.image} alt={option.preview.alt} sizes="(min-width: 1100px) 52vw, (min-width: 761px) 48vw, 88vw" className={styles.previewImage}/>
                </div>
                <span className={styles.previewCaption}>{option.preview.caption}</span>
              </Link>
            </div>
            <div className={styles.copy}>
              <h3>{option.kind}</h3><p>{option.description}</p>
              <ul aria-label="Related projects">{option.cases.map(item=><li key={item.href}><Link href={item.href}>{item.name}<span aria-hidden="true">↗</span></Link></li>)}</ul>
              <Link href="#contact" className={styles.contactLink}>Let’s talk about your business <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
