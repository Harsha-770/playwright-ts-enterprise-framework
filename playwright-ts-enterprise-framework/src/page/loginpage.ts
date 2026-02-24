import {Page, Locator, expect } from '@playwright/test'
import { BasePage } from './base/BasePage'

export class LoginPage extends BasePage {
  private readonly usernameInput : Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

constructor(page:Page){
    super(page)
    this.usernameInput = page.getByRole('textbox',{name:'Username'})
    this.passwordInput = page.getByRole('textbox',{name: 'Password'})
    this.loginButton = page.getByRole('button',{name: 'Login'})
    this.errorMessage = page.getByText('Epic sadface: Username is required')
}
async login(userName:string,Password:string):Promise<void>{
    await this.usernameInput.fill(userName)
    await this.passwordInput.fill(Password)
    await this.loginButton.click()
}
async verifySuccessfulLogin():Promise<void>{
    await expect(this.page).toHaveURL("/inventory/")
}
async verifyLoginError():Promise<void>{
    await expect(this.errorMessage).toBeVisible()
}
}