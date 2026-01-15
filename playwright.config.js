// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { trace } from 'console';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
//export default defineConfig
const config = ({
  testDir: './tests',
  timeout:70*1000,
  expect:{
    timeout:40*1000,
  },
  reporter:'html',
 use:{
  browserName:'chromium',
  headless : false, 
  screenshot :'on',
  trace:'retain-on-failure',
 }
 
});
module.exports = config

