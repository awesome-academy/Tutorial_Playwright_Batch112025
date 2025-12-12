export class LoginPage {
    username: string;
    password: string;

    constructor (username: string, password: string){
        this.username = username;
        this.password = password;
    }
    async gotoLoginPage(): Promise <void> {
         console.log("Login first");
         await new Promise(resolve => setTimeout(resolve, 500));
    }

    async login(): Promise<void> {
        console.log(`Login with username: ${this.username}, password: ${this.password}`);
        await new Promise(resolve => setTimeout(resolve, 500));
    }
}