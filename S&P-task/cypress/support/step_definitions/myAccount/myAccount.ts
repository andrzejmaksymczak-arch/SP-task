const {
  Given,
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

import { basePage } from "../../../pages/basePage/basePage";
import { myAccountPage } from "../../../pages/myAccountPage/myAccountPage";

When("I click on MyAccount icon", () => {
  basePage.clickOnMyAccountIcon();
});

When("User details are shown", () => {
  myAccountPage.isUserNameShown();
});

Then("I select Log out option", () => {
  myAccountPage.clickLogOutButton();
});
