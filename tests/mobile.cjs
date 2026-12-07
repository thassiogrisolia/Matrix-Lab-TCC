const {chromium}=require('playwright');const assert=require('node:assert/strict');const {pathToFileURL}=require('node:url');const path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true});try{
 for(const viewport of [{width:320,height:640},{width:360,height:800},{width:393,height:873},{width:430,height:932},{width:844,height:390}]){
  const page=await browser.newPage({viewport,isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(pathToFileURL(path.resolve('index.html')).href);
  async function fits(name){const d=await page.evaluate(()=>({w:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth,view:document.querySelector('#view').getBoundingClientRect().right,body:document.body.scrollWidth}));assert(d.sw<=d.w+1&&d.body<=d.w+1&&d.view<=d.w+1,JSON.stringify({viewport,name,...d}));}
  async function contained(selector){const d=await page.locator(selector).evaluateAll(es=>es.filter(e=>e.getClientRects().length).map(e=>({left:e.getBoundingClientRect().left,right:e.getBoundingClientRect().right,w:document.documentElement.clientWidth})));assert(d.length&&d.every(r=>r.left>=-1&&r.right<=r.w+1),selector+' outside screen '+JSON.stringify(d));}
  const names=await page.locator('#nav button').allTextContents();assert.equal(names.length,14);
  for(const theme of ['dark','light']){
   if(theme==='light')await page.locator('#theme').click();
   for(let i=0;i<names.length;i++){
    await page.locator('#nav button').nth(i).click();await fits(theme+' '+names[i]);assert((await page.locator('#progress').textContent()).includes(names[i].slice(5)));
    if(i===0){await page.locator('.academic-scope summary').click();await fits('expanded opening');await contained('.opening-config,.opening-dimensions');await page.locator('.academic-scope summary').click();}
    if(i===1){await page.locator('[data-expand-all]').click();await fits('all committee profiles');await contained('.committee-wrap');await page.locator('[data-collapse-all]').click();}
    if(i===2){await contained('.evolution-node,.evolution-choice,.evolution-detail');await page.locator('.evolution-choice').last().click();assert.equal(await page.locator('#milestone-number').textContent(),'MARCO 06');await fits('last milestone');}
    if(i===3){for(const n of [2,3,4,5,6]){await page.locator('#size').selectOption(String(n));await contained('.matrix-demo input,.matrix-demo [data-cell]');assert.equal(await page.locator('[data-cell]').count(),n*n);await fits('matrix '+n);}await page.locator('[data-cell]').last().click();assert.equal(await page.locator('#calc-count').textContent(),'36 / 36');await page.locator('#calc-prev').click();assert.equal(await page.locator('#calc-count').textContent(),'35 / 36');}
    if(i===4){await page.locator('#dim').evaluate(e=>{e.value='3000';e.dispatchEvent(new Event('input',{bubbles:true}))});await fits('maximum complexity');await contained('.complexity-kpis .card,#growth-chart');}
    if(i===5){for(const b of await page.locator('[data-model]').all()){await b.click();await fits('architecture '+await b.textContent());}await contained('.architecture-step');}
    if(i===7){await page.locator('#demo-run').click();await page.waitForFunction(()=>document.getElementById('demo-state').textContent==='Concluído');await page.locator('.replay-details summary').click();await page.locator('#speech-toggle').click();await fits('expanded replay');await contained('.replay-metrics>div,.replay-links,.speech-bubble');}
    if(i===8){await page.locator('.benchmark-table summary').click();await fits('expanded scientific table');await contained('#chart,.benchmark-table .scroll');}
    if(i===9){await page.locator('#race-lines').click();await fits('line race');await contained('#race-line-plot,#race-line-legend');await page.locator('#race-scale').selectOption('linear');await fits('linear race');await page.locator('#race-bars').click();await contained('.race-row');}
    if(i===10){await contained('#view .scroll');assert(await page.locator('#view .scroll').evaluate(e=>e.scrollWidth>e.clientWidth));}
    if(i===12){await page.locator('.thanks-person summary').click();await fits('expanded acknowledgments');}
    if(i===13){await contained('.qr-link');}
   }
  }
  assert.deepEqual(errors,[]);console.log('Mobile: all 14 modules, both themes, expanded states and controls passed',viewport);await page.close();
 }
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
