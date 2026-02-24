import {test as base } from '@playwright/test'
import {LoginPage} from '../page/loginpage'

type Myfixture = {
    loginPage:LoginPage
}

export const test =base.extend<Myfixture>({
    loginPage :async({page},use)=>{
        const loginPage = new LoginPage(page)
        await use(loginPage)
    }
})

export{expect } from '@playwright/test'