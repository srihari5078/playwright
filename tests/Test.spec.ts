import {test,expect} from '@playwright/test'
  
test("tc-001 open the URL",async({page})=>{
    await page.goto("https://www.flipkart.com/");
    await expect(page).toHaveTitle (/Online Shopping Site/);


})
//test("Tc-002 user select the serch button",async({Page})=>{
    //await Page.click("search");
    //await expect(page).toHaveClick ("serach")
//})