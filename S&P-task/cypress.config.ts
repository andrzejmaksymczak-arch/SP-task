import { defineConfig } from "cypress";
/**
 * @type {Cypress.PluginConfig}
 */
import * as browserify from "@cypress/browserify-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { preprocessor } from "@badeball/cypress-cucumber-preprocessor/browserify";

export async function setupNodeEvents(
  on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions,
): Promise<Cypress.PluginConfigOptions> {
  await addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    preprocessor(config, {
      ...browserify.defaultOptions,
      typescript: require.resolve("typescript"),
    }),
  );

  return config;
}

export default defineConfig({
  env: {
    TAGS: "not @ignore",
    user: {
      useremail: "theuser@yahoo.com",
      password: "pass",
    },
    baseApiUrl: "https://euroelectronics.eu/",
  },

  screenshotOnRunFailure: false,
  video: false,
  videoUploadOnPasses: false,
  viewportWidth: 1800,
  viewportHeight: 1200,
  chromeWebSecurity: false,

  e2e: {
    setupNodeEvents(),
    baseUrl: "https://euroelectronics.eu",
    specPattern: "./cypress/features/**/*.feature",
  },
});
