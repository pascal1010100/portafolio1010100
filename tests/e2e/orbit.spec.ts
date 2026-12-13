import { expect, test } from "@playwright/test";

const route="/lab/orbit";

for(const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:568}]){
  test("Orbit keeps a clear and usable business journey at "+viewport.width,async({page},testInfo)=>{
    await page.setViewportSize(viewport);
    await page.goto(route);
    await expect(page.getByRole("heading",{level:1})).toHaveText(/Make your\\s*next idea\\s*real\\./);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/noindex/);
    await expect(page.getByRole("link",{name:"Tell us your idea"})).toBeVisible();
    await expect(page.locator("#work article")).toHaveCount(3);
    await expect(page.getByRole("link",{name:/Talk on WhatsApp/})).toHaveAttribute("href","https://wa.me/50242900009");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    for(const section of ["#intro","#possibilities","#work","#contact"]){
      await page.locator(section).scrollIntoViewIfNeeded();
      await testInfo.attach("orbit-"+viewport.width+"-"+section.slice(1),{body:await page.screenshot(),contentType:"image/png"});
    }
  });
}

test("Orbit has a stable fallback without WebGL",async({page})=>{
  await page.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,contextId:string,...args:unknown[]){
      if(contextId==="webgl"||contextId==="webgl2"||contextId==="experimental-webgl")return null;
      return original.call(this,contextId,...args);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto(route);
  await expect(page.locator("[data-orbit-visual] svg")).toBeVisible();
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  await expect(page.getByRole("link",{name:"Tell us your idea"})).toBeVisible();
});

test("Orbit can render and pause a single 3D scene",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.setViewportSize({width:1440,height:900});
  await page.goto(route);
  const visual=page.locator("[data-orbit-visual]");
  await expect(visual.locator("canvas")).toBeVisible({timeout:20000});
  await visual.getByRole("button",{name:"Pause motion"}).click();
  await expect(visual.getByRole("button",{name:"Play motion"})).toBeVisible();
});
