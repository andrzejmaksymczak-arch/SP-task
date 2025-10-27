import { DataTable } from "@badeball/cypress-cucumber-preprocessor";
import searchBy from "../../support/helpers/interceptEnums/searchByEnum";

class MyAccountPage {
  // locators
  _logOutButton: string = "/account/logout";
  _userName: string = "LastName";

  private userNameDetails = () => {
    return cy.getElementBy(searchBy.CLASS, this._userName);
  };

  private logOutButton = () => {
    return cy.getElementBy(searchBy.HREF, this._logOutButton);
  };

  public visitMyAccountPage() {
    cy.visit("/account");
  }

  public isUserNameShown() {
    return this.userNameDetails().should("be.visible");
  }

  public clickLogOutButton() {
    this.logOutButton().click();
  }
}

export const myAccountPage: MyAccountPage = new MyAccountPage();
