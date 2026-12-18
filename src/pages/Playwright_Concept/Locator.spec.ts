import {expect, test} from "@playwright/test";

// test.use({
//     viewport:{width:1920,height:1080}
// })
test('Locators Practs',async({page})=>{
    page.goto("https://selenium08.blogspot.com/");

//getByText
    await page.getByText('Search',{exact:true}).click();

//getByPlaceHolder
   let SearchWord= await page.getByPlaceholder('Search this blog');
   await SearchWord.fill("Frames");

   await SearchWord.press('Enter');

    let inner=await page.locator('.no-posts-message').waitFor({state:'visible'});
    let Text=await page.locator('.no-posts-message').innerText();
    console.log(inner);
    expect(Text).toBe('No results found');

}
)