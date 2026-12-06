import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("the user is on the Actions page", () => {
  cy.visit("/commands/actions");
});

When("the user types {string} into the email field", (email: string) => {
  cy.get(".action-email").type(email);
});

Then("the email field contains {string}", (email: string) => {
  cy.get(".action-email").should("have.value", email);
});

When("the user clears the email field", () => {
  cy.get(".action-email").clear();
});

Then("the email field is empty", () => {
  cy.get(".action-email").should("have.value", "");
});