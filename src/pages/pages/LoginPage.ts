import { Locator ,Page} from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{

    //private Locators

    private readonly UserName:Locator;
    private readonly Password:Locator;
    private readonly LoginButton:Locator;

    constructor(page:Page){
        super(page);

        this.UserName=page.getByRole('textbox',{name:'Username'});
        this.Password=page.getByRole('textbox',{name:'Password'});
        this.LoginButton = page.getByRole('button', {name:'Login'});
    }

    async gotoLoginPage(username:string,password:string){
        await this.page.goto("https://www.saucedemo.com/");

        await this.UserName.fill(username);
        await this.Password.fill(password);
        await this.LoginButton.click();
        // this.page.pause();

   
    }
}
