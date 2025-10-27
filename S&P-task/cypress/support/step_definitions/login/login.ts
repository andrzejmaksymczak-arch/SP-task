const {
  Given,
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

import { basePage } from "../../../pages/basePage/basePage";
import { loginPage } from "../../../pages/loginPage/loginPage";

cy.fixture("user").then(function (data) {
  this.data = data;
});

When(
  "Login by valid credentials {string} and {string}",
  (email: string, password: string) => {
    loginPage.login(email, password);
  },
);

Then("Log in page is displayed", () => {
  basePage.getPageHeader().should().be.equal.to("Login");
});

Then("I am logged in", () => {
  basePage.getPageHeader().should().be.equal.to("My account");
});

When("I log in as a test user", function () {
  loginPage.login(this.data.email, this.data.password);
});
