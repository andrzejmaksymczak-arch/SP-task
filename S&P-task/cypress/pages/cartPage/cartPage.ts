import searchBy from "../../support/helpers/interceptEnums/searchByEnum";

class CartPage {
  // locators
  _cartIdemTitle: string = "cart__item-title";
  _checkoutButton: string = "cart__checkout";
  _cartItemQuantity: string = "js-qty__num";

  private cartItemTitle = () => {
    return cy.getElementBy(searchBy.CLASS, this._cartIdemTitle);
  };

  private cartItemQuantity = () => {
    return cy.getElementBy(searchBy.CLASS, this._cartItemQuantity);
  };

  private checkoutButton = () => {
    return cy.getElementBy(searchBy.HREF, this._checkoutButton);
  };

  public verifyProductDetailsInCart(productName: string, quantity: number) {
    this.cartItemTitle().should("have.text", productName);
    this.cartItemQuantity().should().be.equal.to(quantity);
  }

  public verifyCheckoutbuttonIsAvailable() {
    this.checkoutButton().should("be.visible");
  }
}

export const cartPage: CartPage = new CartPage();
