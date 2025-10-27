import { DataTable } from "@badeball/cypress-cucumber-preprocessor";
import searchBy from "../../support/helpers/interceptEnums/searchByEnum";

class LoginPage {
  // locators
  _email: string = "CustomerEmail";
  _password: string = "CustomerPassword";
  _rememberMe: string = "RememberMe";
  _signInButton: string = "submit";
  _userName: string = "Navbar-userName u-isRegular";
  _userNameAndSurname: string = ".h5";
  _validationMessage: string = "errors";
  _createAccountButton: string = "customer_register_link";

  private userNameInput = () => {
    return cy.getElementBy(searchBy.ID, this._email);
  };

  private userPasswordInput = () => {
    return cy.getElementBy(searchBy.ID, this._password);
  };

  private signInButton = () => {
    return cy.getElementBy(searchBy.TYPE, this._signInButton);
  };

  public userIdentifier = () => {
    return cy.getElementBy(searchBy.CLASS, this._userNameAndSurname);
  };

  private validationMessage = () => {
    return cy.getElementBy(searchBy.CLASS, this._validationMessage);
  };

  private createAccountButton = () => {
    return cy.getElementBy(searchBy.ID, this._createAccountButton);
  };

  public visitLoginPage() {
    cy.visit("/#/login");
  }

  public login(email: string, password: string) {
    this.userNameInput().type(email);
    this.userPasswordInput().type(password);
    this.signInButton().click();
  }

  public loginByDataTable(dataTable: DataTable) {
    const rows = dataTable.hashes();
    rows.forEach(row => {
      loginPage.login(row.email, row.password);
    });
  }

  public verifyUserIsLoggedIn(username: string) {
    this.userIdentifier().should("be.visible").and("contain", username);
  }

  public isValidationMessageEqual(message: string) {
    this.validationMessage().should("be.visible").and("contain", message);
  }

  public clickCreateAccounttButton() {
    this.createAccountButton().click();
  }
}

export const loginPage: LoginPage = new LoginPage();
