import { chromium } from "@playwright/test";

const urls = process.argv.slice(2);
if (urls.length !== 2) throw new Error("Usage: node scripts/benchmark-continuum.mjs <baseline-url> <optimized-url>");
const browser = await chromium.launch();
try {
  const results = [];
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
          await page.locator("h1").filter({hasText:/Digital experiences with intention|Websites and digital tools for your business/}).waitFor();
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
        }finally{await context.close();}
      }
    }
  }
  console.log(JSON.stringify({note:"Synthetic Chromium measurements; draw calls are not presented FPS; viewport emulation is not physical mobile hardware. LCP and CLS are observed during the initial sampling window.",results},null,2));
}finally{await browser.close();}
