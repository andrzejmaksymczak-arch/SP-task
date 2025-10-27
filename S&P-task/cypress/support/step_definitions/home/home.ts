const { Given } = require("@badeball/cypress-cucumber-preprocessor");

import { basePage } from "../../../pages/basePage/basePage";

Given("I open the application", () => {
  basePage.visitHomePage();
});
