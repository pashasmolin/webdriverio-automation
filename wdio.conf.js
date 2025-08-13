require('dotenv').config();
const allure = require('@wdio/allure-reporter').default;

exports.config = {
  runner: 'local',
  specs: ['./test/specs/**/*.spec.js'],
  maxInstances: 1,
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  waitforTimeout: 10000,

  framework: 'mocha',
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'reports/allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: true
    }]
  ],

  // ⚠️ Remove 'chromedriver' from services (not needed in v9+)
  services: [], // <-- Keep empty or add other services like 'selenium-standalone'

  capabilities: [{
    maxInstances: 1,
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: [
        ...(process.env.HEADLESS === 'true' ? ['--headless=new'] : []),
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--window-size=1920,1080',
        `--user-data-dir=${process.env.CHROME_TEMP_DIR || '/tmp/chrome-profile'}`
      ]
    }
  }],

  afterTest: async function (test, context, { passed }) {
    if (!passed || process.env.SCREENSHOTS_ON_SUCCESS === 'true') {
      const png = await browser.takeScreenshot();
      allure.addAttachment(
        passed ? 'Success Screenshot' : 'Failure Screenshot',
        Buffer.from(png, 'base64'),
        'image/png'
      );
    }
  }
};
