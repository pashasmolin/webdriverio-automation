const LoginPage = require('../pageobjects/Login.page');

describe('Login', () => {
    it('valid login lands on inventory', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
        
        // Correct way to check URL in WebdriverIO
        await expect(browser).toHaveUrl(expect.stringContaining('inventory'));
    });
});