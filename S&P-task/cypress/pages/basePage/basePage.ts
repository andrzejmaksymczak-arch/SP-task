import searchBy from "../../support/helpers/interceptEnums/searchByEnum";

class BasePage {
  // locators
  _myAccountIcon: string = "icon-user";
  _pageHeader: string = "section-header__title";
  _privacyAcceptButton: string = ".cc-allow";
  _newsletterCloseButton: string = ".icon-close";

  private myAccountIcon = () => {
    return cy.getElementBy(searchBy.CLASS, this._myAccountIcon);
  };

  private privacyAcceptButton = () => {
    return cy.getElementBy(searchBy.CLASS, this._privacyAcceptButton);
  };

  private newsletterCloseButton = () => {
    return cy.getElementBy(searchBy.CLASS, this._newsletterCloseButton);
  };

  public visitHomePage() {
    cy.visit("/");
  }

  public getPageHeader = () => {
    return cy.getElementBy(searchBy.CLASS, this._pageHeader);
  };

  public clickOnMyAccountIcon() {
    this.myAccountIcon().click();
  }

  public closePrivacyModal() {
    this.privacyAcceptButton().click();
  }

  public closeNewsletterModal() {
    this.newsletterCloseButton().click();
  }
}

export const basePage: BasePage = new BasePage();
