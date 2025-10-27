import searchBy from "../../support/helpers/interceptEnums/searchByEnum";

class ProductsPage {
  // locators
  _electronics: string = "/collections/electronics";
  _productTypeFilter: string = "filter-product-type";
  _productTypeOptions: string = "tag-list";
  _categoriesMenu: string = "site-nav-item--2";
  _productName: string = "product__link";
  _products: string = "grid-product";
  _productTypeDropdown: string = "CollectionSidebar-5-filter-product-type";
  _productDetailsHeader: string = "product-single__title";
  _productDetailsPrice: string = "money";
  _addToCartButton: string = "add-to-cart";

  private categoriesMenu = () => {
    return cy.getElementBy(searchBy.CLASS, this._categoriesMenu);
  };

  private electronicsDropdownOption = () => {
    return cy.getElementBy(searchBy.HREF, this._electronics);
  };

  private productTypeFilter = () => {
    return cy.getElementBy(searchBy.ID, this._productTypeFilter);
  };

  private productTypeOptions = () => {
    return cy.getElementBy(searchBy.ID, this._productTypeOptions);
  };

  private productName = () => {
    return cy.getElementBy(searchBy.CLASS, this._productName);
  };

  private products = () => {
    return cy.getElementBy(searchBy.CLASS, this._products);
  };

  private productTypeDropdown = () => {
    return cy.getElementBy(searchBy.CLASS, this._productTypeDropdown);
  };

  private productDetailsHeader = () => {
    return cy.getElementBy(searchBy.CLASS, this._productDetailsHeader);
  };

  private productDetailsPrice = () => {
    return cy.getElementBy(searchBy.CLASS, this._productDetailsPrice);
  };

  private addToCartButton = () => {
    return cy.getElementBy(searchBy.CLASS, this._addToCartButton);
  };

  public hoverOverCategoriesMenu() {
    this.categoriesMenu().trigger('mouseover');
  }

  public clickElectronicsDropdownOption() {
    this.electronicsDropdownOption().click();
  }

  public clickAddToCartButton() {
    this.addToCartButton().click();
  }

  public clickOnFirstProduct() {
    this.products()[0].click();
  }

  public expandProductTypeDropdown() {
    this.productTypeDropdown().click();
  }

  public selectProductTypeByName(productTypeName: string) {
    this.productTypeOptions().filter(`:contains(${productTypeName})`).click();
  }

  public selectProductByName(productName: string) {
    this.products().filter(`:contains(${productName})`).click();
  }

  public verifyProductName(productName: string) {
    this.productName().should("have.text", productName);
  }

    public verifyProductDetails() {
    this.productDetailsHeader().should("be.visible");
    this.productDetailsPrice().should("be.visible");
    this.addToCartButton().should("be.visible");
  }
}

export const productsPage: ProductsPage = new ProductsPage();
