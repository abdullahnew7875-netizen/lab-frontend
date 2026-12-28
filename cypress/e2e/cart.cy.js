describe("cart flow", () => {
  it("adds a product, logs in and pays", () => {
    cy.visit("/");
    cy.contains("button", "Add Laptop").click();
    cy.contains("a", "Cart").click();
    cy.get('input[name="email"]').type("zain@example.com");
    cy.get('input[name="password"]').type("test1234");
    cy.contains("button", "Sign in").click();
    cy.contains("Laptop x 1");
    cy.contains("button", "Pay now").click();
    cy.contains("(paid)");
  });
});
