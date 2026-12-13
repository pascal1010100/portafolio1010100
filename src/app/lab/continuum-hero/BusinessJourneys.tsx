"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./business-journeys.module.css";

const options = [
  {
    id: "website", title: "Get more customers", kind: "Websites & bookings",
    description: "A website that helps people find you, understand what you offer and get in touch or book.",
    flow: ["Find your business", "Explore your offer", "Book or contact"],
    cases: [{ name: "Mandalas Hostal — direct bookings", href: "/projects/mandalas-hostal" }, { name: "GuateRaw — travel website", href: "/projects/guateraw-travel" }],
  },
  {
    id: "store", title: "Sell online", kind: "Online stores & apps",
    description: "An easy way for customers to explore your products and place an order, or use your digital product.",
    flow: ["Discover products", "Choose what to buy", "Review the order"],
    cases: [{ name: "Nativa Market — store demo", href: "/projects/nativa-market" }, { name: "Open Narrative — web app", href: "/projects/open-narrative" }],
  },
  {
    id: "operations", title: "Simplify daily work", kind: "Business tools & automation",
    description: "Connect the tools you already use, organize requests and reduce repetitive tasks.",
    flow: ["Receive a request", "Organize the details", "Coordinate the work"],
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
            <div className={styles.scene} aria-hidden="true">
              <div className={styles.halo}/>
              <div className={styles.orbit}/>
              <div className={styles.orbitSecond}/>
              <div className={styles.nodes} key={option.id}>
                {option.flow.map((step,index)=><div key={step} className={styles.node}><span className={styles.nodeLight}>{String(index+1).padStart(2,"0")}</span><span>{step}</span></div>)}
              </div>
            </div>
            <div className={styles.copy}>
              <h3>{option.kind}</h3><p>{option.description}</p>
              <ul aria-label="Related projects">{option.cases.map(item=><li key={item.href}><Link href={item.href}>{item.name}<span aria-hidden="true">↗</span></Link></li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
