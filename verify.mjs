import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
for(const width of [1440,390,320]){
 const page=await browser.newPage({viewport:{width,height:960}})
 await page.goto('http://127.0.0.1:3054',{waitUntil:'networkidle'})
 for(const lang of ['en','pt','en']){
  const pt=lang==='pt'
  assert.equal(await page.locator('html').getAttribute('lang'),pt?'pt-PT':'en')
  assert.ok((await page.locator('#inicio p').innerText()).startsWith(pt?'Na Kontext':'At Kontext'))
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
  if(width!==320)await page.screenshot({path:(pt?'pt-':'')+width+'.png',fullPage:width===390})
  assert.ok(await page.locator('figure img').evaluate(img=>img.naturalWidth>0))
  assert.equal(await page.locator('.cert article').count(),3)
  assert.equal(await page.locator('#sobre h2').innerText(),pt?'Sobre mim':'About me')
  await page.locator("a.contact").click()
  await page.locator("#contacto textarea").waitFor({state:"visible",timeout:3000})
  assert.ok(await page.locator("#contacto textarea").evaluate(el=>el.getBoundingClientRect().top<innerHeight))
  if(width===1440)await page.locator("#contacto").screenshot({path:lang+"-contact.png"})
  const toggle=page.locator('summary').first()
  await toggle.click()
  assert.equal(await page.locator('details[open]').count(),0)
  await toggle.click()
  assert.match(await page.locator('details[open] p').innerText(),pt?/despesas/:/expenses/)
  const download=page.waitForEvent('download',{timeout:4000})
  await page.locator('[download]').click()
  assert.equal((await download).suggestedFilename(),pt?'Hernani-Silva-CV.pdf':'Hernani-Silva-CV-EN.pdf')
  await page.locator('button[aria-pressed=false]').click()
  await page.evaluate(()=>window.scrollTo(0,0))
  await page.reload({waitUntil:'networkidle'})
 }
 const form=page.locator('#contacto form')
 assert.equal(await page.locator('form[data-netlify=true]').count(),1)
 await form.locator('[name=name]').fill('Ana')
 await form.locator('[name=email]').fill('ana@example.org')
 const message=form.locator('textarea')
 await message.fill('Olá & React')
 let attempts=0
 await page.route('**/*',route=>{
   if(route.request().method()!=='POST')return route.continue()
   const data=new URLSearchParams(route.request().postData())
   assert.equal(data.get('form-name'),'contact')
   assert.equal(data.get('message'),'Olá & React')
   return route.fulfill({status:++attempts===1?500:200,body:''})
 })
 await form.locator('button').click()
 await form.getByText(/Não foi possível/).waitFor({timeout:3000})
 assert.equal(await message.inputValue(),'Olá & React')
 await form.locator('button').click()
 await form.getByText(/Mensagem enviada/).waitFor({timeout:3000})
 assert.equal(await message.inputValue(),'')
 console.log(width,'OK')
}
}finally{await browser.close()}
