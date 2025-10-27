import { DataTable } from "@badeball/cypress-cucumber-preprocessor";
import searchBy from "../../support/helpers/interceptEnums/searchByEnum";

class SignUpPage {
  // locators
  _firstName: string = "FirstName";
  _lastName: string = "LastName";
  _email: string = "Email";
  _password: string = "CreatePassword";
  _validationMessage: string = "errors";
  _createAccountButton: string = "register-submit";

  private firstNameInput = () => {
    return cy.getElementBy(searchBy.ID, this._firstName);
  };

  private lastNameInput = () => {
    return cy.getElementBy(searchBy.ID, this._lastName);
  };

  private emailInput = () => {
    return cy.getElementBy(searchBy.ID, this._email);
  };

  private passwordInput = () => {
    return cy.getElementBy(searchBy.ID, this._password);
  };

  private validationMessage = () => {
    return cy.getElementBy(searchBy.CLASS, this._validationMessage);
  };

  private createAccountButton = () => {
    return cy.getElementBy(searchBy.ID, this._createAccountButton);
  };

  public clickCreateAccounttButton() {
    this.createAccountButton().click();
  }

  public visitSignUpPage() {
    cy.visit("/account/register");
  }

  public createAccount(
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) {
    this.firstNameInput().type(firstName);
    this.lastNameInput().type(lastName);
    this.emailInput().type(email);
    this.passwordInput().type(password);
    this.createAccountButton().click();
  }

  public signUpByDataTable(dataTable: DataTable) {
    const rows = dataTable.hashes();
    rows.forEach(row => {
      signUpPage.createAccount(
        row.email,
        row.password,
        row.firstName,
        row.lastName,
      );
    });
  }

  public isValidationMessageEqual(message: string) {
    this.validationMessage().should("be.visible").and("contain", message);
  }
}

export const signUpPage: SignUpPage = new SignUpPage();
