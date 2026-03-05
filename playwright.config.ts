import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  
  testDir: './tests',
  reporter: 'html',
  timeout: 50*1000,
   expect : {
      timeout: 5000,
    },  

  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    headless: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  }, 

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

});