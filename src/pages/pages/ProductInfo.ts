import {BasePage} from "./BasePage";
import {expect, Locator,Page} from "@playwright/test";

export class ProductInfo extends BasePage{

    //private Locators
    private readonly ProductTitle:Locator;
    private readonly ProductMetaData:Locator;    
    private readonly ProductMap:Map<string,string|number>;
    private readonly AddToCartBtn:Locator;
    constructor(page:Page){
        super(page);
        this.ProductTitle=page.locator('//div[normalize-space()="Sauce Labs Backpack"]');
        this.ProductMetaData=page.locator('.inventory_details_desc_container');
        this.ProductMap=new Map<string,string | number>;
        this.AddToCartBtn=page.getByRole('button',{name:'Add to cart'});
    }

    async ProductInformation(Text:String){
    await this.ProductTitle.waitFor({state:'attached'});
    await this.ProductTitle.click();
      let ProudctTiteText=  await this.ProductTitle.innerText();
      expect(ProudctTiteText).toBe(Text);
    }

    async productMetData(){
        let metaData=await this.ProductMetaData.allInnerTexts();
        for(let data of metaData){
    // let meta=data.split('$');
    // let metakey=meta[0].trim();
    // let metaValue=meta[1].trim();

    let index=data.indexOf('$');
    let metakey=data.substring(0,index).trim();
    let metaValue=data.substring(index).trim();
    this.ProductMap.set(metakey,metaValue);
    console.log("MetaKey is ",metakey);
    console.log("MetaValue is",metaValue);
    await this.AddToCartBtn.click();
        }
    }
}