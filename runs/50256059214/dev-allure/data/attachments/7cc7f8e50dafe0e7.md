# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SearchResult.spec.ts >> @smoke Flow of Search Functionality
- Location: tests/SearchResult.spec.ts:11:1

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | import{BasePage} from "./BasePage";
  3  | 
  4  | export class LoginPage extends BasePage{
  5  | 
  6  |     //private Locators
  7  |         
  8  |     private readonly EmailId :Locator;
  9  |     private readonly password:Locator;
  10 |     private readonly Login:Locator;
  11 |     private readonly LoginError:Locator;
  12 |     private readonly logout :Locator;
  13 |     private readonly LoginSuccMessage :Locator;
  14 | 
  15 |     //constructor of the page class:init the Locators
  16 |     constructor(page:Page){
  17 |         super(page);
  18 |         this.EmailId = page.getByRole('textbox', { name: 'E-Mail Address' });
  19 |         this.password = page.getByRole('textbox', { name: 'Password' });
  20 |         this.Login=page.getByRole('button', { name: 'Login' });
  21 |         this.LoginError=page.locator('.alert.alert-danger.alert-dismissible');
  22 |         this.logout=page.getByRole('link', { name: 'Logout' });
  23 |         this.LoginSuccMessage=page.getByRole('link', { name: 'Edit your account information' });
  24 |     }
  25 | 
  26 |     //3.Public page actions(methods)/behaviour :
  27 |     async gotoLoginPage():Promise<void>
  28 |     {
  29 |         // await this.page.goto("opencart/index.php?route=account/login") ;
  30 |         //https://naveenautomationlabs.com/
  31 |         await this.page.goto("opencart/index.php?route=account/login");
  32 |         //above provided partial url coz for other env the initial domain name will be different
  33 |        let URL= await this.page.url();
  34 |        console.log(URL);
  35 |        
  36 |     }
  37 |     async getPageTitle(){
  38 |        return await this.page.title(); //public mrthod calling private method called encapsulation 
  39 |         //e.g getPageTitle using title method
  40 |     }
  41 | 
  42 |     async doLogin(username:string,password:string){
  43 | 
> 44 |         await this.EmailId.fill(username);
     |                            ^ Error: locator.fill: value: expected string, got undefined
  45 |         await this.password.fill(password);
  46 |         await this.Login.click();
  47 |        
  48 | 
  49 |     }
  50 | 
  51 |    
  52 |     // async isInvalidError():Promise<boolean> {
  53 | 
  54 |     //   return await this.LoginError.visible();
  55 |     // }
  56 |     async loginSuccessful(){
  57 |       return  await this.LoginSuccMessage.isVisible();
  58 |     }
  59 |     async loginErrorCheck(){
  60 |         // let errorText=await this.LoginError.innerText();
  61 |         // console.log("Error Text is ",errorText);
  62 |         await this.LoginError.isVisible();
  63 |     }
  64 | 
  65 |     async logoutCheckClick(){
  66 |         await this.logout.click();
  67 | 
  68 |     }
  69 |     
  70 |     async logoutCheckVisible(){
  71 |        return await this.logout.visible();
  72 | 
  73 |     }
  74 | }
```