export type ProjectView={label:string;src:string;alt:string;mobile?:{src:string;alt:string}}
export const mobileOverviews:Record<string,ProjectView["mobile"]> = {
 "simbiosis":{src:"/images/review-2026-12-14/simbiosis-hero-mobile.jpg",alt:"Simbiosis website hero on a mobile screen"},
}
export const additionalViews:Record<string,ProjectView[]> = {
 "simbiosis":[{label:"Solutions",src:"/images/review-2026-12-14/simbiosis-solutions.jpg",alt:"Simbiosis website section presenting business needs and consulting and technology solutions",mobile:{src:"/images/review-2026-12-14/simbiosis-solutions-mobile.jpg",alt:"Simbiosis website solutions section on a mobile screen"}}],
 "taller-caos":[{label:"Concept studies",src:"/images/review-2026-12-14/taller-caos-work.jpg",alt:"Taller Caos website archive of identified conceptual artistic studies"},{label:"Creative process",src:"/images/review-2026-12-14/taller-caos-process.jpg",alt:"Taller Caos website section explaining the creative process"}],
}
