const { Before } = require("@badeball/cypress-cucumber-preprocessor");

Before({ tags: "@loginApi" }, () => {
  const loginUrl = "account/login";
  cy.request({
    method: "POST",
    url: `${Cypress.env("baseApiUrl")}${loginUrl}`,
    form: true,
    headers: {
      "Content-Type": "application/json",
    },
    body: {
      user: {
        email: Cypress.env("user").useremail,
        password: Cypress.env("user").password,
      },
    },
  }).then(response => {
    const jwtToken = response.body.user.token;
    window.localStorage.setItem("jwtToken", jwtToken);
    cy.visit("/");
  });
});
