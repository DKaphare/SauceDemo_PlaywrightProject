// import {test} from "@playwright/test";
import { LoginPage } from "../../src/pages/pages/LoginPage";
import {test,expect} from "../../src/pages/Fixtures/pageFixtures";


// let LP :LoginPage;
test('Login Functionality',async({LP})=>{

  // LP=new LoginPage(page)p;-'[]
  // await LP.gotoLoginPage();// this step will required if fixtures is not used
  
  await LP.gotoLoginPage(process.env.U!,process.env.P!);
})