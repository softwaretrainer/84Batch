# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TestSuite_Regression.spec.ts >> Regression Test Suite >> TC001 - Login and Logout
- Location: tests\TestSuite_Regression.spec.ts:5:4

# Error details

```
Error: page.goto: net::ERR_CONNECTION_CLOSED at https://sureshitacademy.in/hrms/login.php
Call log:
  - navigating to "https://sureshitacademy.in/hrms/login.php", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - table [ref=f1e2]:
    - rowgroup [ref=f1e3]:
      - row [ref=f1e4]:
        - cell [ref=f1e5]
        - cell [ref=f1e7]
  - table [ref=f1e8]:
    - rowgroup [ref=f1e9]:
      - row [ref=f1e10]:
        - cell [ref=f1e11]:
          - table [ref=f1e12]:
            - rowgroup [ref=f1e13]:
              - row [ref=f1e14]:
                - cell [ref=f1e15]
                - cell [ref=f1e16]
                - cell [ref=f1e17]
                - cell [ref=f1e18]
                - cell [ref=f1e19]
                - cell [ref=f1e20]
  - generic [ref=f1e21]:
    - table [ref=f1e22]:
      - rowgroup [ref=f1e23]:
        - row [ref=f1e24]:
          - cell [ref=f1e25]
          - cell [ref=f1e26]:
            - table [ref=f1e27]:
              - rowgroup [ref=f1e28]:
                - row [ref=f1e29]:
                  - cell [ref=f1e30]
                  - cell [ref=f1e31]:
                    - table [ref=f1e33]:
                      - rowgroup [ref=f1e34]:
                        - row [ref=f1e35]:
                          - cell [ref=f1e36]
                          - cell [ref=f1e37]
                        - row [ref=f1e38]:
                          - cell "Login Name :" [ref=f1e39]
                          - cell [ref=f1e40]:
                            - textbox [ref=f1e41]
                        - row [ref=f1e42]:
                          - cell "Password :" [ref=f1e43]
                          - cell [ref=f1e44]:
                            - textbox [ref=f1e45]
                        - row [ref=f1e46]:
                          - cell [ref=f1e47]:
                            - button "Login" [ref=f1e48]
                          - cell [ref=f1e49]:
                            - button "Clear" [ref=f1e50]
                        - row [ref=f1e51]:
                          - cell [ref=f1e52]
                          - cell [ref=f1e53]:
                            - strong [ref=f1e54]
                  - cell [ref=f1e55]
                  - cell [ref=f1e57]
                - row [ref=f1e58]:
                  - cell [ref=f1e59]
                - row [ref=f1e60]:
                  - cell [ref=f1e61]
                - row [ref=f1e62]:
                  - cell [ref=f1e63]
                  - cell [ref=f1e65]
                - row [ref=f1e66]:
                  - cell [ref=f1e67]
                  - cell [ref=f1e68]:
                    - table [ref=f1e69]:
                      - rowgroup [ref=f1e70]:
                        - row [ref=f1e71]:
                          - cell "Orange HRM comes as a comprehensive solution for the efficient management and development of your Human Resource. It will assist you in the complex and strategic process of managing this crucial resource of your enterprise. Based on modular architecture, it facilitates a vast range of HR activities, with features that reflect the main HR management activities. It comes as a web-enabled application and considering the available flexibility, OrangeHRM is a perfect platform for reengineering your HR processes and achieving a new level of HR Management." [ref=f1e72]
                - row [ref=f1e73]:
                  - cell [ref=f1e74]
                  - cell [ref=f1e76]
                - row [ref=f1e77]:
                  - cell [ref=f1e78]
                  - cell [ref=f1e79]
                - row [ref=f1e80]:
                  - cell [ref=f1e81]
                  - cell [ref=f1e82]
                  - cell [ref=f1e83]
                  - cell [ref=f1e84]
                  - cell [ref=f1e85]
                  - cell [ref=f1e86]
          - cell [ref=f1e87]
    - table [ref=f1e88]:
      - rowgroup [ref=f1e89]:
        - row [ref=f1e90]:
          - cell [ref=f1e91]:
            - link "SureshIT" [ref=f1e92] [cursor=pointer]:
              - /url: "#"
```

# Test source

```ts
  1  | //To provide re-usable functions /methods related to whole application
  2  | import { Global } from './Global';
  3  | 
  4  | export class General extends Global {
  5  |     //re-usable functions / methods related to whole application
  6  |     //user-defined methods
  7  |  async openApplication(){
> 8  |     await this.page.goto(this.url);
     |                     ^ Error: page.goto: net::ERR_CONNECTION_CLOSED at https://sureshitacademy.in/hrms/login.php
  9  |     console.log("Application Opened");
  10 |  }
  11 |  async login() {
  12 |     await this.page.locator(this.textbox_loginname).fill(this.username);
  13 |     await this.page.locator(this.textbox_password).fill(this.password);
  14 |     await this.page.locator(this.button_login).click();
  15 |     console.log("Login Completed");
  16 | 
  17 |  }
  18 |  async logout() {
  19 |     await this.page.locator(this.link_logout).click();
  20 |     console.log("Logout Completed");
  21 |  }
  22 |  async addNewEmployee() {
  23 |    const frame = this.page.frameLocator(this.frame_empinfo);
  24 |    await frame.locator(this.button_add).click();
  25 |    await frame.locator(this.textbox_empfirstname).fill(this.empfirstname);
  26 |    await frame.locator(this.textbox_emplastname).fill(this.emplastname);
  27 |    await frame.locator(this.button_save).click();
  28 |    console.log("New Employee Added");
  29 |  }
  30 |  async waitStmt() {
  31 |     await this.page.waitForTimeout(3000);
  32 |     console.log("Waited for 3 seconds");
  33 |  }
  34 | 
  35 |  
  36 | }
```