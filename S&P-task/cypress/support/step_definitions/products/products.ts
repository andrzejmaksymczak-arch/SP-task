const {
  Given,
  When,
  Then,
} = require("@badeball/cypress-cucumber-preprocessor");

import { productsPage } from "../../../pages/productsPage/productsPage";

When("I select electronics category", (type: string) => {
  productsPage.hoverOverCategoriesMenu();
  productsPage.clickElectronicsDropdownOption();
});

When("I Apply filters to search {product}", (product: string) => {
  productsPage.expandProductTypeDropdown();
  productsPage.selectProductTypeByName(product);
});

When(
  "{string} is displayed as a product match the search criteria and filters applied",
  (productName: string) => {
    productsPage.verifyProductName(productName).
});

Then("I select product {string}", (productName: string) => {
    productsPage.selectProductByName(productName);
});

Then("Product details are displayed", () => {
    productsPage.verifyProductDetails();
});

Then("And I add product to the cart", () => {
    productsPage.clickAddToCartButton();
});
 