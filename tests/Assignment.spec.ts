
import {test,expect} from '@playwright/test'
  
/*test("tc-001 open the URL",async({page})=>{
    await page.goto("file:///C:/Users/RELIANCE/Downloads/Locators%20html%20Application.html");
    await page.getByRole('button',{name:'Submit'});

// test 2 increase the volume
 await page.getByRole('slider', {name:'margin-top:5px;'});
 await page.locator('input[type="range"]').fill('90');
 await page.getByRole('combobox',{name:'Country'});
 await page.getByRole('checkbox',{name:'Accept Terms'}).first().click();
 await page.getByRole('radio',{name:'Monthly'}).click();
})

test("TC-001 Verify Checkbox and click on the check box",async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/checkboxes");
   await expect(page.getByText("Checkboxes")).toBeVisible();
   await (page.getByRole('checkbox').first()).check();

})

//Assignment 2
test("TC-001 add the elimenyt and click on Delet button",async({page})=>{
 await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
 await expect(page.getByText("Add/Remove Elements")).toBeVisible();
 await  page.getByRole('button',{name:'Add Element'}).click();
 await expect(page.getByText("Delete")).toBeVisible();
 await  page.getByRole('button',{name:'Delete'}).click();
})
 */

//Assignment 3
test("TC-001Open URL,2.Click on Please select option 3.drop downSelect Option 2 value from dropdown",async({page})=>{
 await page.goto("https://the-internet.herokuapp.com/dropdown");
 await page.locator('#dropdown').selectOption({index:1});
 
 
})

/*//Assignment 4
test("page enabile and Diabile buttons",async({page})=>{
    //open URL
    await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
    //click on Remove Checkbox
    await page.getByText("A checkbox").click();
    //Click on Remove Button
    await page.getByRole('button',{name:'Remove'}).click();
    // Click  Add
    await page.getByRole('button',{name:'Add'}).click();
   // verify Remove button is appered 
   await page.getByRole('button',{name:'Remove'});
   //go to enabe and disable
   await page.getByTitle("Enable/disable");
   //verify the textbox is enabaled or not
   await page.locator('[type="text"]')
   //If click on enable button
   await page.getByRole('button',{name:'Enable'}).click();
   //verify the textbo is enabled or not.
   await page.locator('[type="text"]').click();
   //enter your name in text box level and do click on disable button.
   await page.locator('[type="text"]').fill('srihari');
    await page.getByRole('button',{name:'Disable'}).click();
   //
})

// Assignment 5
test("downlode the file", async({page})=>{
   await page.goto('https://the-internet.herokuapp.com/download');
   //verify the page
   await expect(page.getByText('File Downloader')).toBeVisible();
   await page.locator('#content > div > a:nth-child(6)').click()
   await page.waitForTimeout(5000)
});
 

// Assignment 6
test("verifing the email", async({page})=>{
   await page.goto('https://the-internet.herokuapp.com/forgot_password');
   //verify the page
   await expect(page.getByText('Forgot Password')).toBeVisible();
   await page.locator('#email').fill('Srihari5078@gmail.com');
   const button =  page.getByRole('button', { name: 'Retrieve password' });
   await button.click();
   await expect(page.getByText('Internal Server Error')).toBeVisible();
   //await page.waitForTimeout(5000);
});

// Assignment 7
test("click the click me button", async({page})=>{
   await page.goto('https://obstaclecourse.tricentis.com/Obstacles/22505/retry');
    await expect(page.getByText('Test Automation Obstacle: Ids are not everything')).toBeVisible();
  const button= await page.locator('#dontuseid');
  await button.first().click();
}); 
*/
 //Assignment 8
test("click the i am the one button", async({page})=>{
   await page.goto('https://obstaclecourse.tricentis.com/Obstacles/12952/retry');
    await expect(page.getByText('Test Automation Obstacle: Twins')).toBeVisible();
  const button= await page.locator('#id');
  await button.first().click();
});  
