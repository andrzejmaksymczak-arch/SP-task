const { Then } = require("@badeball/cypress-cucumber-preprocessor");

import { cartPage } from "../../../pages/cartPage/cartPage";

Then(
  "Cart is updated correctly with the selected item {string} with quantity {number}",
  (productName: string, quantity: number) => {
    cartPage.verifyProductDetailsInCart(productName, quantity);
  },
);
