import {test as baseTest,expect} from "@playwright/test";
import { BasePage } from "../pages/BasePage";
import { LoginPage } from "../pages/LoginPage";
import {ProductInfo} from "../pages/ProductInfo";
import {Checkout} from "../pages/Checkout";

type pageFixtures={
    LP:LoginPage,
    BP:BasePage,
    PP:ProductInfo,
    CP:Checkout
};

export let test= baseTest.extend<pageFixtures>({


    BP:async({page},use)=>{
        let BP= new BasePage(page);
        await use(BP);
    },
    LP:async({page},use)=>{
        let LP=new LoginPage(page);
        await use(LP);
    },
    PP:async({page},use)=>{
        let PP= new ProductInfo(page);
        await use(PP);
    },
    CP:async({page},use)=>{
        let CP=new Checkout(page);
        await use(CP);
    }
});
export{expect}  from "@playwright/test";