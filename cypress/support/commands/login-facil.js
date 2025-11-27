Cypress.Commands.add("loginVazio", () => {
    cy.contains("button", "Login").click();
    cy.get(".MuiCardContent-root > .MuiPaper-root").should("have.text", "Both fields are required.");
});

Cypress.Commands.add("loginInvalido", (user, password, message) => {
    cy.get("#«r1»").type(user);
    cy.get("#«r2»").type(password);
    cy.contains("button", "Login").click();
    cy.get(".MuiCardContent-root > .MuiPaper-root").should("have.text", message);
});

Cypress.Commands.add("loginValido", (user, password, message) => {
    cy.get("#«r1»").type(user);
    cy.get("#«r2»").type(password);
    cy.contains("button", "Login").click();
    cy.contains("h5", message).should("be.visible");
});
