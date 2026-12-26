import {existsSync} from 'node:fs'
import {test,expect} from '@playwright/test'
import {projects} from './app/projects'
test('navigation, diagrams, all case studies, résumé and theme',async({page},info)=>{
 const errors:string[]=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto('/')
 await page.waitForLoadState('networkidle')
 await page.evaluate(()=>document.fonts.ready)
 await expect(page.locator('h1')).toContainText('Deepak')
 await expect(page.getByRole('link',{name:'LinkedIn',exact:true})).toHaveAttribute('href','https://www.linkedin.com/in/marella-venkata-deepak-2173a0357/')
 await expect(page.getByText(/IAMPro/)).toBeVisible()
 await expect(page.getByRole('link',{name:'Verify acceptance'})).toHaveAttribute('href',/ieeecsbangalorechapter[.]github[.]io[/]icdds[/]accepted-papers[.]html$/)
 await expect(page.locator('#research a[href*="github.com"]')).toHaveCount(0)
 await expect(page.locator('#research .cta')).toHaveAttribute('href','/medichain-ai.pdf')
 await page.getByRole('link',{name:'Research',exact:true}).click()
 await expect(page.locator('#research')).toBeInViewport()
 await expect.poll(()=>page.locator('.paper img').evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(800)
 const response = await page.request.get('/medichain-ai.pdf')
 expect(response.status()).toEqual(200)
 expect((await response.body()).subarray(0,4).toString()).toBe('%PDF')
 await page.locator('.brand').click()
 await page.screenshot({path:'test-results/'+info.project.name+'.png' ,fullPage:true})
 await page.locator('.hero [role=button]').nth(2).press('Enter')
 await expect(page.locator('.hero [aria-live]')).toHaveText(projects[0].flow[1][1])
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy()
 await page.getByRole('button',{name:'Toggle theme'}).click()
 await expect(page.locator('#home')).toHaveClass('night')
 await expect(page.getByText(/IAMPro/)).toBeVisible()
 await expect(page.getByRole('link',{name:'Verify acceptance'})).toHaveAttribute('href',/ieeecsbangalorechapter[.]github[.]io[/]icdds[/]accepted-papers[.]html$/)
 await page.screenshot({path:'test-results/'+info.project.name+'-dark.png'})
 await page.getByRole('link',{name:'Work',exact:true}).click()
 for(const p of projects){
 await page.locator('.project').filter({hasText:p.name}).click()
 const dialog=page.getByRole('dialog')
 await expect(dialog).toBeVisible()
 await expect(dialog.locator('h2')).toHaveText(p.name)
 if(p.repo==='medic'){
  await expect(dialog.locator('a[href*="github.com"]')).toHaveCount(0)
  await expect(dialog.getByRole('link',{name:'Verify acceptance'})).toHaveAttribute('href',/accepted-papers[.]html$/)
 }
 if(existsSync("public/"+p.photo)) await expect.poll(()=>dialog.locator('img').evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
 await dialog.locator('[role=button]').first().press('Enter')
 await expect(dialog.locator('[aria-live]')).toHaveText(p.flow[3][1])
 await page.keyboard.press('Escape')
 }
 for(const name of ['About','Contact'])await page.getByRole('link',{name,exact:true}).click()
 if(!existsSync("public/resume.pdf")){await expect(page.getByText("Download résumé")).toHaveCount(0);expect(errors).toEqual([]);return}
 const download=page.waitForEvent('download')
 await page.getByText('Download résumé').click()
 expect((await download).suggestedFilename()).toBe('resume.pdf')
 expect(errors).toEqual([])
})

test('project artwork and return link work with reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/')
 await expect(page.locator('.cover svg')).toHaveCount(projects.length)
 await expect(page.locator('.cover svg').first()).toHaveCSS('transition-duration','0s')
 await page.getByRole('link',{name:'Back to top'}).click()
 await expect(page.locator('header')).toBeInViewport()
})
