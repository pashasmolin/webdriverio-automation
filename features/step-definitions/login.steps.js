const { Given, When, Then } = require('@wdio/cucumber-framework');
const LoginPage = require('../../test/pageobjects/Login.page');

Given('I am on the login page', async () => {
    await LoginPage.open();
});

When('I log in with {string} and {string}', async (username, password) => {
    await LoginPage.login(username, password);
});

Then('I should be on the inventory page', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining('inventory'));
});