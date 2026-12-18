import {test,expect} from "@playwright/test"

test('Alerts Handle',async({page})=>{
    await page.goto("https://demo.automationtesting.in/Frames.html");
    
    page.on('dialog',async(JSPromptPopup)=>{
    if(JSPromptPopup.type()==='prompt')
    {
        console.log(JSPromptPopup.message());
        await JSPromptPopup.accept("hello JS prompt popup now u can go thanks !")
    }

    })
})


test('Assertions',async({page})=>{

await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=product/product&path=57&product_id=49");
console.log("Hit URL");
let ProductName=await page.getByRole('heading',{name:"Samsung Galaxy Tab 10.1"}).textContent();
let ProductName1=await page.getByRole('heading',{name:"Samsung Galaxy Tab 10.1"}).isEnabled();
console.log(ProductName);
await expect(ProductName,'Samsung Galaxy Tab 10.1');
await expect(ProductName1


})