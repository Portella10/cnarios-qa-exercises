/// <reference types="cypress" />

describe("Fluxo de login baseado em função", () => {
    beforeEach(() => {
        cy.visit("/login-flow");
    });

    it("Validacao de campos vazios deve aparecer mensagem de erro", () => {
        cy.loginVazio();
    });

    it("Credencias invalidas deve apresentar uma mensagem de erro", () => {
        cy.loginInvalido("wrongUser", "wrongPass", "Invalid username or password.");
    });

    it("Faca login como usario e deve aparecer uma mensagem de boas vindas", () => {
        cy.loginValido("user", "user123", "Welcome, user");
    });

    it("Faca login como administrador e deve aparecer uma mensagem de boas vindas", () => {
        cy.loginValido("admin", "admin123", "Welcome, admin");
    });

    it("Funcionalidade de logout deve apresentar o formulario de login", () => {
        cy.loginValido("user", "user123", "Welcome, user");
        cy.contains("button", "Logout").click();
        cy.contains("h5", "Login").should("be.visible");
    });
});
