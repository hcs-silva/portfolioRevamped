import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']})
const baseURL=process.env.PORTFOLIO_URL||'http://localhost:3018'
try{
for(const width of [1440,390,320]){
 const page=await browser.newPage({viewport:{width,height:960}})
 await page.goto(baseURL,{waitUntil:'networkidle'})
 for(const lang of ['en','pt','en']){
  const pt=lang==='pt'
  assert.equal(await page.locator('html').getAttribute('lang'),pt?'pt-PT':'en')
  assert.ok((await page.locator('#inicio p').innerText()).startsWith(pt?'Na Kontext':'At Kontext'))
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
  if(width!==320 && !process.argv.includes('--no-screenshots'))await page.screenshot({path:(pt?'pt-':'')+width+'.png',fullPage:width===390})
  await page.locator('summary').first().click()
  assert.match(await page.locator('details[open] p').innerText(),pt?/despesas/:/expenses/)
  const download=page.waitForEvent('download',{timeout:4000})
  await page.locator('[download]').click()
  assert.equal((await download).suggestedFilename(),pt?'Hernani-Silva-CV.pdf':'Hernani-Silva-CV-EN.pdf')
  await page.locator('button[aria-pressed=false]').click()
  await page.evaluate(()=>window.scrollTo(0,0))
  await page.reload({waitUntil:'networkidle'})
 }
 console.log(width,'OK')
}
}finally{await browser.close()}
