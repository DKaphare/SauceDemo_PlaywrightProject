import {expect, Page, test} from "@playwright/test";
test.describe("Locators Example",()=>{
test('Locators Practs',async({page})=>{
 await   page.goto("https://www.w3schools.com/html/html_tables.asp");
    //Use of Loctor chaining Concept
    let Val=await page.locator('#customers>>tr>>td').allInnerTexts();
    for(let e of Val){
        console.log(e);
    }
})

test.skip('click on checkbox',async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable.html");
   


    while(true){
 let isUserPresent=await page.locator('#resultTable td:has-text("Garry.White")').first().isVisible();
 if(isUserPresent){
    await page.locator('#resultTable td:has-text("Garry.White")').first().getByRole('checkbox').check();
    break;
 }
    }
}
)

test('click on all element',async({page})=>{
    let ALLChecks=await  page.locator('//table[@id="resultTable"]//tr//td').getByRole('checkbox').all();
    for(let k of ALLChecks){
        k.check();
    }

})

test('Locator using filter option',async({page})=>{
    let PlayerName="Dhruv Jurel";
    await page.goto("https://www.cricinfo.com/series/india-in-sri-lanka-2026-1543999/sri-lanka-vs-india-1st-test-1544001/full-scorecard");
  let batsman= await page.locator('.ci-scorecard-table').first()
  .locator('tbody tr ')
  .filter({hasText:`${PlayerName}`})
  .first()
  .innerText();
  console.log(batsman);

})
})
//Dropdown
test.describe('Dropdown Example',()=>{


test('dropdown when Select Tag present',async({page})=>{

    await page.goto("https://orangehrm.com/contact-sales");
    await page.getByRole('combobox',{name:"Country"}).selectOption("India");
    await page.getByRole('combobox',{name:"Country"}).selectOption({label:'Argentina'});
   
    await page.getByRole('combobox',{name:"Country"}).selectOption({value:'France'});
   
    await page.getByRole('combobox',{name:"Country"}).selectOption({index:15});
    
})
test('dropdown when select tag is not present',async({page})=>{
    await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");
    await page.locator('.comboTreeArrowBtnImg').first().click();
    await selectDropdown(page,['choice 5']);
})

async function selectDropdown(page:Page,choices:string[]){
    for(let ch of choices){
    await page.locator("span.comboTreeItemTitle")
    .filter({ hasText: 'ch' })
    .first()
    .click();

    }
}
})
test.describe('Others Example',()=>{
    
test('Get Attribute Function',async({page})=>{
    await page.goto("https://www.amazon.in/");
    let hrefVal=await page.locator('.navFooterDescItem a').getAttribute('href');
    console.log(hrefVal);
    
})

test('frames Concept',async({page})=>{

    await page.goto("https://demo.automationtesting.in/Frames.html");
    let ParentFrame=await page.frameLocator('#singleframe');
    let Text=await page.frameLocator('#singleframe').getByRole('heading',{name:'iFrame Demo',level:5}).textContent();
    console.log(Text);

    // await ParentFrame.getByRole('textbox',{name:"text"}).fill("Frame Testing");
    await ParentFrame.locator('//input[@type="text"]').fill("Frame Testing");
    await page.getByRole('link',{name:'Iframe with in an Iframe'}).click();

    
})

test('iFrame Count',async({page})=>{
 await page.goto("https://demo.automationtesting.in/Frames.html");
//  let FramesC= await page.locator("//iframe").count();
let FrameLength= await page.frames();
 let len=FrameLength.length;

 for(let k of FrameLength){
    console.log(k);
 }
    
})

})