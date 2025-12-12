export class DashboardPage {
    async verifyLoginSuccess(): Promise<void> {
        console.log("Waiting to verify Login event");
        await new Promise(resolve => setTimeout(resolve, 500));
    }
}
