import {test} from "@playwright/test";

test('@smoke Hit URL',async({page})=>{
    await page.goto("https://www.google.com/");
})