import { LoginPage } from "./pages/loginPage";
import { DashboardPage } from "./pages/dashboardPage";

async function testLogin() {
    const loginPage = new LoginPage("admin", "123456");
    const dashboardPage = new DashboardPage();

    await loginPage.gotoLoginPage( );
    await loginPage.login();
    await dashboardPage.verifyLoginSuccess();

    console.log("Test complete!");
}

testLogin();
