import{test,Page} from "@playwright/test";


test('Context Practice',async({browser})=>{

    let context1= await browser.newContext();
    let Page1=await context1.newPage();
    (await Page1).goto("https://www.google.com");
    let URl1= Page1.title();
    console.log(URl1);
    // (await Page1).pause();

    let context2= await browser.newContext();
    let Page2=await context2.newPage();
    (await Page2).goto("https://www.google.com/")
    let URl2=Page2.title();
    console.log(URl2);
    // (await Page2).pause();
})

test('Assertions check',async(page)=>{
  
})