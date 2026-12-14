import {chromium} from "@playwright/test";
import {mkdir,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const sites=[
 ["mandalas-hostal","https://www.mandalashostels.com/","Mandalas"],
 ["nomada-fantasma","https://nomadafantasma.com/es","Nómada Fantasma"],
 ["guateraw-travel","https://guaterawtravel.com/","GuateRaw"],
 ["taylor-warner-digital","https://taylorwarnerdigital.com/","Taylor"],
 ["taller-caos","https://taller-caos.vercel.app/","Taller Caos"],
 ["not-your-money-laundry","https://not-your-money-laundry.vercel.app/","Laundry"],
 ["nativa-market","https://nativa-gamma.vercel.app/","Nativa"],
 ["open-narrative","https://opennarrative.co/","Narrative"],
];
await mkdir("project-captures",{recursive:true});
const browser=await chromium.launch();
const results=[];
try{
 for(const [slug,url,expected] of sites){
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const context=await browser.newContext({viewport,reducedMotion:"reduce",deviceScaleFactor:1});
   try{
    const page=await context.newPage();
    const response=await page.goto(url,{waitUntil:"domcontentloaded",timeout:25000});
    await page.locator("body").waitFor({state:"visible",timeout:10000});
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(1800);
    const body=await page.locator("body").innerText();
    const title=await page.title();
    const finalUrl=page.url();
    const ok=!!response?.ok()&&(title+" "+body).toLowerCase().includes(expected.toLowerCase())&&!/authentication required|deployment protection|vercel authentication/i.test(title+" "+body.slice(0,400));
    if(ok){
      const file=slug+"-"+viewport.width+".jpg";
      const bytes=await page.screenshot({path:"project-captures/"+file,type:"jpeg",quality:85,animations:"disabled"});
      if(viewport.width===390&&slug!=="taylor-warner-digital"&&slug!=="taller-caos"){
        const gitBlob=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
        const base64=bytes.toString("base64");
        console.log("MOBILE_BLOB "+file+" "+gitBlob);
        for(let i=0;i<base64.length;i+=4096)console.log("COVER "+file+" "+base64.slice(i,i+4096));
      }
    }
    results.push({slug,url,finalUrl,viewport,status:response?.status(),title,matched:ok,heading:await page.locator("h1").first().textContent({timeout:2000}).catch(()=>null)});
   }catch(error){results.push({slug,url,viewport,matched:false,error:String(error)});}
   finally{await context.close();}
  }
 }
}finally{await browser.close();await writeFile("project-captures/report.json",JSON.stringify(results,null,2));}
