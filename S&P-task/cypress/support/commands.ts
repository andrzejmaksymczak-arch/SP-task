import crudEnum from "../support/helpers/interceptEnums/crudEnum";
declare global {
  namespace Cypress {
    interface Chainable {
      getElementBy(attr: string, value: string): any;
      waitForAlias(alias: string): void;
    }
  }
}

Cypress.Commands.add("getElementBy", (attr: string, value: string) => {
  return cy.get(`[${attr}="${value}"]`);
});

Cypress.Commands.add("waitForAlias", (alias: string) => {
  return cy.wait(alias);
});
