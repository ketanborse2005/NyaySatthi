import { test,expect } from '@playwright/test'

test('onboarding reaches the home screen',async({page})=>{
  await page.goto('/');await page.getByRole('button',{name:'English'}).click()
  await page.getByLabel('Your name').fill('Ketan');await page.getByRole('button',{name:'Student'}).click();await page.getByRole('button',{name:'Get started'}).click()
  await page.getByRole('button',{name:'I understand — continue'}).click();await expect(page.getByText('Hello, Ketan!')).toBeVisible()
})
test('complaint flow reaches a letter preview',async({page})=>{
  await page.goto('/');await page.evaluate(()=>{localStorage.setItem('ns.lang','en');localStorage.setItem('ns.profile',JSON.stringify({name:'Ketan',professionId:'student',language:'en',textSize:'normal',safetyMode:false}));localStorage.setItem('ns.consent','yes')})
  await page.goto('/complain');await page.getByRole('button',{name:/Product or Service/}).click();await page.getByRole('button',{name:/Defective product/}).click();await page.getByRole('button',{name:/Plan/}).click();await page.getByRole('button',{name:/letter/i}).first().click()
  await expect(page.getByRole('dialog')).toBeVisible();await page.getByLabel('Company or seller').fill('Seller');await page.getByLabel('Purchase date').fill('2026-10-30');await page.getByLabel('What happened').fill('Item did not work');await page.getByLabel('What you request').fill('Please respond');await page.getByRole('button',{name:'Preview your letter'}).click();await expect(page.getByText(/Subject: Complaint about a product or service/)).toBeVisible()
})
test('SOS opens emergency numbers from a page',async({page})=>{
  await page.goto('/');await page.evaluate(()=>{localStorage.setItem('ns.lang','en');localStorage.setItem('ns.profile',JSON.stringify({name:'Ketan',professionId:'student',language:'en',textSize:'normal',safetyMode:false}));localStorage.setItem('ns.consent','yes')})
  await page.goto('/home');await page.getByRole('button',{name:'Emergency'}).click();await expect(page.getByRole('dialog')).toContainText('112')
})
