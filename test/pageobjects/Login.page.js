// test/pageobjects/Login.page.js
class LoginPage {
    get username() { return $('#user-name'); }
    get password() { return $('#password'); }
    get loginBtn() { return $('#login-button'); }

    async open() {
        await browser.url('/');
    }

    async login(user, pass) {
        await this.username.setValue(user);
        await this.password.setValue(pass);
        await this.loginBtn.click();
    }
}

module.exports = new LoginPage();