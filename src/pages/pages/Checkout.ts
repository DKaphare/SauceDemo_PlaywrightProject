import {Locator,Page} from "@playwright/test";
import {BasePage} from "./BasePage";

export class Checkout extends BasePage {

private readonly checkoutBtn:Locator; 
private readonly FName:Locator;  
private readonly LName:Locator;
private readonly PINCODE:Locator;
private readonly continueBtnLink:Locator;
private readonly checkoutInfoL:Locator;
private readonly checkoutMetaDataMap :Map<string,string |number>;
private readonly checkoutBtnLink:Locator;
private readonly checkoutButton:Locator;

    constructor (page:Page){
        super(page);
        this.checkoutBtn=page.locator('.shopping_cart_link')
        this.FName=page.locator('//input[@id="first-name"]');
        this.LName=page.locator('//input[@id="last-name"]');
        this.PINCODE=page.locator('//input[@id="postal-code"]');
        this.continueBtnLink=page.getByRole('button', { name: 'Continue' });
        this.checkoutInfoL=page.locator('.summary_info div');
        this.checkoutMetaDataMap= new Map<string,string| number>;
        this.checkoutBtnLink=page.locator('.shopping_cart_link');
        this.checkoutButton=page.getByRole('button', { name: 'Checkout1' });
    }


    async CheckoutFunctionaity(){
        await this.checkoutBtnLink.click();
        await this.checkoutButton.click();
    }
    async CheckoutForm(){
        await this.FName.fill("Sharayu");
        await this.LName.fill("Alhat");
        await this.PINCODE.fill("400709");
        await this.continueBtnLink.click();

    }
    async checkoutInfo(){

        let CheckoutData= await this.checkoutInfoL.allInnerTexts();

        for( let data of CheckoutData){

            let D= data.split(":");
            let DataKey=D[0].trim();
            let Datavalue=D.slice(1).join(':').trim();

            this.checkoutMetaDataMap.set(DataKey,Datavalue);
            console.log("Keys are : ",DataKey);
            console.log("values are:",Datavalue);

        }


    }
    async clickOnFinish(){
      await  this.page.getByRole('button', { name: 'Finish' }).click();
    }
}
//Chatgpt solutin loop on mltiplethings
/*
async checkoutInfo() {

    const payment = await this.page.locator('[data-test="payment-info-value"]').innerText();

    const shipping = await this.page.locator('[data-test="shipping-info-value"]').innerText();

    const subtotal = await this.page.locator('[data-test="subtotal-label"]').innerText();

    const tax = await this.page.locator('[data-test="tax-label"]').innerText();

    const total = await this.page.locator('[data-test="total-label"]').innerText();

    this.checkoutMetaDataMap.set("Payment Information", payment);
    this.checkoutMetaDataMap.set("Shipping Information", shipping);

    for (let data of [subtotal, tax, total]) {

        let index = data.indexOf(':');

        let key = data.substring(0, index).trim();
        let value = data.substring(index + 1).trim();

        this.checkoutMetaDataMap.set(key, value);
    }

    console.log(this.checkoutMetaDataMap);
}/** */