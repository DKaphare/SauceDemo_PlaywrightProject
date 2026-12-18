import {test} from "@playwright/test";

test('Hit URL',async({page})=>{
    await page.goto("https://www.google.com/");
})