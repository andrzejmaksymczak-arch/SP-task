const {
  Given,
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

import { DataTable } from "@badeball/cypress-cucumber-preprocessor";
import { signUpPage } from "../../../pages/signUpPage/signUpPage";
import { loginPage } from "../../../pages/loginPage/loginPage";
import { faker } from '@faker-js/faker';

cy.fixture("user").then(function (data) {
  this.data = data;
  this.email = faker.internet.email();
});

When("Navigate to the signup page", () => {
  signUpPage.visitSignUpPage();
});

When("Navigate to the Login page", () => {
  signUpPage.visitSignUpPage();
});

When(
  "I Create a new user account by entering an unique credentials",
  function () {
    var firstName = faker.person.firstName();
    var lastName = faker.person.lastName();

    signUpPage.createAccount(
      this.email,
      this.data.password,
      firstName,
      lastName,
    );
});

When(
  "I Create a new user account by entering incorrect {string} for {string}",
  (dataTable: DataTable) => {
    signUpPage.signUpByDataTable(dataTable);
  },
);

Then("Error message {string} should be shown", (message: string) => {
  signUpPage.isValidationMessageEqual(message);
});

When("I log in as a new user", function () {
  loginPage.login(this.email, this.data.password);
});
