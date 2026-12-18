# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ProductInfo.spec.ts >> Login To Checkout Flow >> @smoke Checkout Flow
- Location: tests\ProductInfo.spec.ts:14:1

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.shopping_cart_link')

```

# Test source

```ts
  1  | import {Locator,Page} from "@playwright/test";
  2  | import {BasePage} from "./BasePage";
  3  | 
  4  | export class Checkout extends BasePage {
  5  | 
  6  | private readonly checkoutBtn:Locator; 
  7  | private readonly FName:Locator;  
  8  | private readonly LName:Locator;
  9  | private readonly PINCODE:Locator;
  10 | private readonly continueBtnLink:Locator;
  11 | private readonly checkoutInfoL:Locator;
  12 | private readonly checkoutMetaDataMap :Map<string,string |number>;
  13 | private readonly checkoutBtnLink:Locator;
  14 | private readonly checkoutButton:Locator;
  15 | 
  16 |     constructor (page:Page){
  17 |         super(page);
  18 |         this.checkoutBtn=page.locator('.shopping_cart_link')
  19 |         this.FName=page.locator('//input[@id="first-name"]');
  20 |         this.LName=page.locator('//input[@id="last-name"]');
  21 |         this.PINCODE=page.locator('//input[@id="postal-code"]');
  22 |         this.continueBtnLink=page.getByRole('button', { name: 'Continue' });
  23 |         this.checkoutInfoL=page.locator('.summary_info div');
  24 |         this.checkoutMetaDataMap= new Map<string,string| number>;
  25 |         this.checkoutBtnLink=page.locator('.shopping_cart_link');
  26 |         this.checkoutButton=page.getByRole('button', { name: 'Checkout' });
  27 |     }
  28 | 
  29 | 
  30 |     async CheckoutFunctionaity(){
> 31 |         await this.checkoutBtnLink.click();
     |                                    ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  32 |         await this.checkoutButton.click();
  33 |     }
  34 |     async CheckoutForm(){
  35 |         await this.FName.fill("Sharayu");
  36 |         await this.LName.fill("Alhat");
  37 |         await this.PINCODE.fill("400709");
  38 |         await this.continueBtnLink.click();
  39 | 
  40 |     }
  41 |     async checkoutInfo(){
  42 | 
  43 |         let CheckoutData= await this.checkoutInfoL.allInnerTexts();
  44 | 
  45 |         for( let data of CheckoutData){
  46 | 
  47 |             let D= data.split(":");
  48 |             let DataKey=D[0].trim();
  49 |             let Datavalue=D.slice(1).join(':').trim();
  50 | 
  51 |             this.checkoutMetaDataMap.set(DataKey,Datavalue);
  52 |             console.log("Keys are : ",DataKey);
  53 |             console.log("values are:",Datavalue);
  54 | 
  55 |         }
  56 | 
  57 | 
  58 |     }
  59 |     async clickOnFinish(){
  60 |       await  this.page.getByRole('button', { name: 'Finish' }).click();
  61 |     }
  62 | }
  63 | //Chatgpt solutin loop on mltiplethings
  64 | /*
  65 | async checkoutInfo() {
  66 | 
  67 |     const payment = await this.page.locator('[data-test="payment-info-value"]').innerText();
  68 | 
  69 |     const shipping = await this.page.locator('[data-test="shipping-info-value"]').innerText();
  70 | 
  71 |     const subtotal = await this.page.locator('[data-test="subtotal-label"]').innerText();
  72 | 
  73 |     const tax = await this.page.locator('[data-test="tax-label"]').innerText();
  74 | 
  75 |     const total = await this.page.locator('[data-test="total-label"]').innerText();
  76 | 
  77 |     this.checkoutMetaDataMap.set("Payment Information", payment);
  78 |     this.checkoutMetaDataMap.set("Shipping Information", shipping);
  79 | 
  80 |     for (let data of [subtotal, tax, total]) {
  81 | 
  82 |         let index = data.indexOf(':');
  83 | 
  84 |         let key = data.substring(0, index).trim();
  85 |         let value = data.substring(index + 1).trim();
  86 | 
  87 |         this.checkoutMetaDataMap.set(key, value);
  88 |     }
  89 | 
  90 |     console.log(this.checkoutMetaDataMap);
  91 | }/** */
```