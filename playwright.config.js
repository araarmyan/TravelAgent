// playwright.config.js

export default {
  use: {
    browserType: 'chromium',
    launchOptions: {
      args: [`--user-data-dir=D:\\JavaProjects\\TravelAgent\\TravelAgent\\tourvisor-profile`]
    }
  }
};