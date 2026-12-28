import { chromium } from "playwright";
const base = process.env.A11Y_BASE_URL || "http://127.0.0.1:5173";
const browser=await chromium.launch().catch(()=>chromium.launch({channel:'chrome'}));
const routes=['/','/detalles','/tendencias','/provincias','/correlaciones','/proyecciones','/modelo-ia','/brechas',...['factores','quintil','etnia','sexo-educacion','resumen','uso','regional'].map(v=>'/brechas?vista='+v),...Array.from({length:15},(_,i)=>'/defensa#'+(i+1)),'/no-existe'];
const results=[];
await Promise.all([390,1366].map(async width=>{
 const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
 let errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 for(const [i,path] of routes.entries()){
 errors=[];
 await page.goto(base+path);
 await page.waitForSelector('h1, h2, .def-stage',{timeout:2500}).catch(()=>{});
 await page.waitForLoadState("networkidle");
 if(path.startsWith("/defensa") && await page.locator(".def-progress").getAttribute("aria-valuenow")!==path.split("#")[1]) errors.push("slide");
 if(i<15){
 await page.locator('.research-guide summary').click({timeout:1500}).catch(()=>errors.push('guide'));
 await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
 await page.waitForTimeout(400);
 }
 const content=await page.locator('body').innerText();
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 const bad=content.split('\n').filter(t=>/undefined|NaN|Error al|\(\)|\(al \)|Failed to fetch/.test(t));
 if(i===14&&!content.includes('BADEHOG'))errors.push('CEPAL');
 if(i===6&&!content.includes('Fairlie'))errors.push('Fairlie');
 if(overflow||errors.length||bad.length||content.length<90)console.log(width,path,overflow,errors,bad,content.length);

 if (i===14 && await page.locator("main table tbody tr").count()!==6) errors.push("regional rows");
 if (i===6 && (!content.includes("24.9") || !content.includes("37.3") || content.includes("def_s11_g_"))) errors.push("Fairlie values");
 if (i===5) {
   await page.locator("main select").nth(1).selectOption("7");
   await page.locator(".fig-title").filter({hasText:"2032"}).first().waitFor({timeout:5000}).catch(()=>errors.push("horizon"));
 }
 if (i===4) {
   await page.locator("main select").first().selectOption("SL.UEM.TOTL.ZS");
   await page.locator(".fig-title").filter({hasText:"Desempleo"}).first().waitFor({timeout:5000}).catch(()=>errors.push("pair"));
 }
 if (i===6) {
   await page.locator('a[href="#fairlie"]').first().click();
   if(!page.url().endsWith("#fairlie")) errors.push("Fairlie navigation");
   const slider=page.locator('main input[type="range"]').first();
   const old=await slider.inputValue();
   await slider.press("End");
   if(await slider.inputValue()===old) await slider.press("Home");
   await page.waitForTimeout(500);
   if(await slider.inputValue()===old || !await page.locator(".sim-unit").count()) errors.push("simulator");
 }
 if (overflow || errors.length || bad.length || content.length<90) results.push({width,path,errors,overflow,bad,length:content.length});
 }
}));
await browser.close();
if (results.length) {
  console.error(results);
  process.exitCode=1;
} else console.log(routes.length*2,"screen checks passed, including scenario, correlation and household controls");
