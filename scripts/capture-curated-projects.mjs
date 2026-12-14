import {chromium} from "@playwright/test";
import {mkdir,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const targets=[
 {slug:"simbiosis",url:"https://carolina-jose.vercel.app/",expect:"Simbiosis",views:[["hero",null],["solutions","#soluciones"]]},
 {slug:"taller-caos",url:"https://taller-caos.vercel.app/",expect:"Taller Caos",views:[["hero",null],["work","#archivo"],["process","#proceso"]]},
 {slug:"taylor-warner-digital",url:"https://taylorwarnerdigital.com/",expect:"Taylor",views:[["about","#about"],["services","#services"]]},
];
await mkdir("curated-captures",{recursive:true});
const browser=await chromium.launch();
const report=[];
try{
 for(const target of targets){
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const context=await browser.newContext({viewport,deviceScaleFactor:1,reducedMotion:"reduce"});
   try{
    const page=await context.newPage();
    const response=await page.goto(target.url,{waitUntil:"domcontentloaded",timeout:25000});
    await page.locator("body").waitFor({state:"visible",timeout:10000});
    await page.evaluate(()=>document.fonts.ready);
    const title=await page.title();
    if(!response?.ok()||!title.toLowerCase().includes(target.expect.toLowerCase())||/authentication|deployment protection/i.test(title))throw Error("Unexpected public response: "+response?.status()+" "+title);
    for(const [view,selector] of target.views){
      try{
       if(selector){await page.locator(selector).waitFor({state:"visible",timeout:5000});await page.locator(selector).evaluate(el=>window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.scrollY-80)));}
       else await page.evaluate(()=>window.scrollTo(0,0));
       await page.waitForTimeout(900);
       await page.evaluate(async()=>{await Promise.all([...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).map(i=>i.decode().catch(()=>{})));});
       const file=target.slug+"-"+view+"-"+viewport.width+".jpg";
       const bytes=await page.screenshot({path:"curated-captures/"+file,type:"jpeg",quality:86,animations:"disabled"});
       const sha256=createHash("sha256").update(bytes).digest("hex");
       const gitBlob=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
       report.push({file,url:page.url(),title,selector,viewport,sha256,gitBlob});
       if(viewport.width===1440){
        const base64=bytes.toString("base64");
        for(let i=0;i<base64.length;i+=4096)console.log("COVER "+file+" "+base64.slice(i,i+4096));
       }
      }catch(error){report.push({slug:target.slug,view,viewport,error:String(error)});}
    }
   }catch(error){report.push({slug:target.slug,viewport,error:String(error)});}
   finally{await context.close();}
  }
 }
}finally{await browser.close();await writeFile("curated-captures/report.json",JSON.stringify(report,null,2));console.log("REVIEW_REPORT "+JSON.stringify(report));}
