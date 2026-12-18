import {test} from "@playwright/test"

test('Webtable check naveen Website',async({page})=>{

    await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");
    let Name="frankie_ross";
    while(true){
        let ifUserPresnt= await page.locator('#dataTable tr td input[type="checkbox"]').filter({hasText:`{Name}`}).isVisible();
        if(ifUserPresnt){
            await page.locator('table#dataTable tr').filter({ hasText:`{Name}` }).first().getByRole('checkbox').check();
            break;
        }
        else{
            let nextEle=await page.getByRole('button', { name: '›' });
            await nextEle.click();
              await page.waitForTimeout(1500)

            let isNextEleDisabled=await nextEle.isDisabled();
            if(isNextEleDisabled){
                console.log("Pagination is over");
                break;
            }
        }
    }

})