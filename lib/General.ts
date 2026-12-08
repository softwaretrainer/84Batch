//To provide re-usable functions /methods related to whole application
import { Global } from './Global';

export class General extends Global {
    //re-usable functions / methods related to whole application
    //user-defined methods
 async openApplication(){
    await this.page.goto(this.url);
    console.log("Application Opened");
 }
 async login() {
    await this.page.locator(this.textbox_loginname).fill(this.username);
    await this.page.locator(this.textbox_password).fill(this.password);
    await this.page.locator(this.button_login).click();
    console.log("Login Completed");

 }
 async logout() {
    await this.page.locator(this.link_logout).click();
    console.log("Logout Completed");
 }
 async addNewEmployee() {
   const frame = this.page.frameLocator(this.frame_empinfo);
   await frame.locator(this.button_add).click();
   await frame.locator(this.textbox_empfirstname).fill(this.empfirstname);
   await frame.locator(this.textbox_emplastname).fill(this.emplastname);
   await frame.locator(this.button_save).click();
   console.log("New Employee Added");
 }
 async waitStmt() {
    await this.page.waitForTimeout(3000);
    console.log("Waited for 3 seconds");
 }

 
}