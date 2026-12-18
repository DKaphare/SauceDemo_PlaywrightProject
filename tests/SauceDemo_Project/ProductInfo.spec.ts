
import { LoginPage } from "../../src/pages/pages/LoginPage";
import {test,expect} from "../../src/pages/Fixtures/pageFixtures";

test.describe('Login To Checkout Flow',async()=>{
test('Product All Info',async({PP,LP})=>{

    await LP.gotoLoginPage(process.env.U!,process.env.P!);
    
    await PP.ProductInformation(process.env.ProductTitle!);
    await PP.productMetData();
})

test('Checkout Flow',async({LP,PP,CP})=>{
  
      await LP.gotoLoginPage(process.env.U!,process.env.P!);
    
    await PP.ProductInformation(process.env.ProductTitle!);
    await PP.productMetData();
    await CP.CheckoutFunctionaity();
    await CP.CheckoutForm();
    await CP.checkoutInfo();
    await CP.clickOnFinish();
})
});