import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const urls = process.argv.slice(2);
if (urls.length !== 2) throw new Error("Usage: node scripts/benchmark-continuum.mjs <baseline-url> <optimized-url>");
const browser = await chromium.launch();
try {
  const results = [];
  const interactions = [];
  await mkdir("continuum-captures", {recursive:true});
  for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
    for (let run=0;run<3;run++) {
      for (const index of (run%2===0?[0,1]:[1,0])) {
        const context=await browser.newContext({viewport,reducedMotion:"no-preference"});
        try {
          const page=await context.newPage();
          await page.addInitScript(()=>{
            window.__bench={draws:0,lcp:null,cls:0,longTaskMs:0};
            const original=WebGLRenderingContext.prototype.drawArrays;
            WebGLRenderingContext.prototype.drawArrays=function(...args){
              window.__bench.draws++;
              return original.apply(this,args);
            };
            for(const type of ["largest-contentful-paint","layout-shift","longtask"]){
              if(!PerformanceObserver.supportedEntryTypes.includes(type))continue;
              new PerformanceObserver(list=>{
                for(const entry of list.getEntries()){
                  if(type==="largest-contentful-paint")window.__bench.lcp=entry.startTime;
                  if(type==="layout-shift"&&!entry.hadRecentInput)window.__bench.cls+=entry.value;
                  if(type==="longtask")window.__bench.longTaskMs+=entry.duration;
                }
              }).observe({type,buffered:true});
            }
          });
          const response=await page.goto(urls[index],{waitUntil:"load"});
          if(!response?.ok())throw new Error("HTTP "+response?.status());
          await page.getByRole("heading", {level:1}).waitFor({state:"visible",timeout:15000});
          await page.locator("canvas").first().waitFor({state:"visible",timeout:15000});
          await page.waitForTimeout(2000);
          const start=await page.evaluate(()=>({draws:window.__bench.draws,time:performance.now()}));
          await page.waitForTimeout(4000);
          const visible=await page.evaluate(()=>({
            ...window.__bench,time:performance.now(),
            jsBytes:performance.getEntriesByType("resource").filter(e=>e.initiatorType==="script"||/\.js(?:\?|$)/.test(e.name)).reduce((sum,e)=>sum+e.transferSize,0),
            canvas:[document.querySelector("canvas")?.width,document.querySelector("canvas")?.height]
          }));
          await page.locator("#contact").scrollIntoViewIfNeeded();
          await page.waitForTimeout(1500);
          const offStart=await page.evaluate(()=>window.__bench.draws);
          await page.waitForTimeout(2000);
          const offEnd=await page.evaluate(()=>window.__bench.draws);
          results.push({version:index===0?"baseline":"optimized",viewport,run:run+1,lcpMs:visible.lcp,clsApprox:visible.cls,longTaskMs:visible.longTaskMs,jsTransferBytes:visible.jsBytes,drawCallsPerSecond:(visible.draws-start.draws)*1000/(visible.time-start.time),offscreenDrawCalls:offEnd-offStart,canvas:visible.canvas});
          if(index===1){
            const tabs=page.getByRole("tablist",{name:"Explore services"});
            await tabs.waitFor({state:"visible",timeout:15000});
            await tabs.scrollIntoViewIfNeeded();
            const geometry=page.locator("[data-service-geometry]");
            await geometry.waitFor({state:"visible"});
            // Capture only the first repetition, without modifying the timing of samples.
            for(const name of ["Applications","Automation","AI Integration","Websites"]){
              const button=tabs.getByRole("tab",{name,exact:true});
              await page.evaluate(()=>{
                const stage=document.querySelector("[data-service-geometry]");
                if(!stage)throw new Error("Missing service stage");
                let clicked=null,first=null,previous=null,lastChange=null;
                const gaps=[];
                const observer=new MutationObserver(records=>{if(clicked!==null&&records.some(record=>record.target.hasAttribute("data-service-scene"))){if(first===null)first=performance.now();lastChange=performance.now();}});
                observer.observe(stage,{subtree:true,attributes:true,attributeFilter:["style","opacity","transform"]});
                const listen=()=>{clicked=performance.now();};
                document.addEventListener("click",listen,{capture:true,once:true});
                window.__interactionSample=new Promise(resolve=>{
                  const tick=now=>{
                    if(clicked===null){requestAnimationFrame(tick);return;}
                    if(previous!==null)gaps.push(now-previous);
                    previous=now;
                    if(now-clicked<1100){requestAnimationFrame(tick);return;}
                    observer.disconnect();
                    document.removeEventListener("click",listen,true);
                    const sorted=[...gaps].sort((a,b)=>a-b);
                    resolve({firstSceneUpdateMs:first===null?null:first-clicked,lastSceneChangeMs:lastChange===null?null:lastChange-clicked,frameGapP95Ms:sorted[Math.min(sorted.length-1,Math.floor(sorted.length*.95))]??null,frames:gaps.length});
                  };
                  requestAnimationFrame(tick);
                });
              });
              await button.click();
              if(await button.getAttribute("aria-selected")!=="true")throw new Error("Service state did not change: "+name);
              const metrics=await page.evaluate(()=>window.__interactionSample);
              if(metrics.firstSceneUpdateMs===null)throw new Error("No scene update: "+name);
              interactions.push({viewport,run:run+1,service:name,...metrics});
              if(run===0)await page.locator("#services").screenshot({path:"continuum-captures/"+viewport.width+"-"+name.toLowerCase()+".png",animations:"allow"});
            }
            // Keep full-page evidence independent of timing samples.
            if(run===0){
              await page.emulateMedia({reducedMotion:"reduce"});
              await page.evaluate(()=>window.scrollTo(0,0));
              await page.evaluate(()=>document.fonts.ready);
              await page.waitForTimeout(350);
              await page.screenshot({path:"continuum-captures/"+viewport.width+"-full-home.png",fullPage:true,animations:"disabled"});
              const work=page.getByRole("tablist",{name:"Explore featured projects"});
              for(const name of ["Mandalas Hostal","Nativa Market","Open Narrative"]){
                await work.getByRole("tab",{name,exact:true}).click();
                await page.locator("#selected-work").screenshot({path:"continuum-captures/"+viewport.width+"-project-"+name.toLowerCase().replaceAll(" ","-")+".png",animations:"disabled"});
              }
              await page.locator("#philosophy").screenshot({path:"continuum-captures/"+viewport.width+"-process.png",animations:"disabled"});
              await page.locator("#contact").screenshot({path:"continuum-captures/"+viewport.width+"-contact.png",animations:"disabled"});
              await page.goto(new URL("/projects",urls[index]).href,{waitUntil:"load"});
              await page.locator("[data-archive-stage] [data-cover-active=true] img, [data-archive-stage] img[data-cover-active=true]").evaluate(image=>image.decode());
              await page.screenshot({path:"continuum-captures/"+viewport.width+"-archive.png",fullPage:true,animations:"disabled"});
              await page.getByRole("tablist",{name:"Project index"}).getByRole("tab",{name:"Open Narrative",exact:true}).click();
              await page.locator("[data-archive-stage] [data-cover-active=true] img, [data-archive-stage] img[data-cover-active=true]").evaluate(image=>image.decode());
              await page.screenshot({path:"continuum-captures/"+viewport.width+"-archive-ai.png",fullPage:true,animations:"disabled"});
              for(const slug of ["simbiosis","taller-caos","taylor-warner-digital"]){
                await page.goto(new URL("/projects/"+slug,urls[index]).href,{waitUntil:"load"});
                if(slug==="simbiosis")await page.locator("[data-case-cover][data-device=\""+(viewport.width<=600?"mobile":"desktop")+"\"]").waitFor({state:"visible"});
                await page.locator("[data-case-cover] img").evaluate(image=>image.decode());
                const nextImage=page.locator("[data-project-cover]").last().locator("img");
                if(await nextImage.count())await nextImage.evaluate(async image=>{image.loading="eager";await image.decode()}).catch(()=>{});
                await page.screenshot({path:"continuum-captures/"+viewport.width+"-case-"+slug+".png",fullPage:true,animations:"disabled"});
                const journey=page.locator("[data-case-journey]");
                if(await journey.count()){
                  await journey.getByRole("button").nth(2).click();
                  await journey.locator("[data-scene-step=\"2\"]").waitFor({state:"visible"});
                  await journey.screenshot({path:"continuum-captures/"+viewport.width+"-journey-"+slug+".png",animations:"disabled"});
                }
              }
            }
          }
        }finally{await context.close();}
      }
    }
  }
  console.log(JSON.stringify({note:"Synthetic Chromium measurements; draw calls are not presented FPS; viewport emulation is not physical mobile hardware. LCP and CLS are observed during the initial sampling window. Interaction timing uses click-to-scene-group-mutation and requestAnimationFrame intervals, not display latency.",results,interactions},null,2));
}finally{await browser.close();}
