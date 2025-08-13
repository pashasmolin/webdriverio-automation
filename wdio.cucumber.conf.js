// wdio.cucumber.conf.js
require('dotenv').config();
const allure = require('@wdio/allure-reporter').default;

exports.config = {
  runner: 'local',
  specs: ['./features/**/*.feature'],
  maxInstances: 1,
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  waitforTimeout: 10000,

  framework: 'cucumber',
    cucumberOpts: {
    require: ['./features/step-definitions/*.js'],
    requireModule: ['@babel/register'],
    timeout: 60000,
},
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'reports/allure-results',
      useCucumberStepReporter: true
    }]
  ],

  services: [],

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

  cucumberOpts: {
    require: ['./features/step-definitions/**/*.js'],
    timeout: 60 * 1000
  },

  afterStep: async function (_step, _ctx, { passed }) {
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
