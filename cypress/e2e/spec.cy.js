 describe('LOGIN', () => {

  // 1. STANDARD USER - DATA-TEST
  it('should login with standard_user', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="username"]')
      .should('be.visible')
      .and('be.enabled')
      .type('standard_user')

    cy.get('[data-test="password"]')
      .should('be.visible')
      .and('be.enabled')
      .type('secret_sauce')

    cy.get('[data-test="login-button"]')
      .should('be.visible')
      .and('be.enabled')
      .click()

    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('be.visible').and('contain', 'Products')
  })


  // 2. LOCKED OUT USER - ID
  it('should show error for locked_out_user', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('#user-name')
      .should('be.visible')
      .type('locked_out_user')

    cy.get('#password')
      .should('be.visible')
      .type('secret_sauce')

    cy.get('#login-button')
      .should('be.visible')
      .and('be.enabled')
      .click()

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'locked out')
  })


  // 3. PROBLEM USER - CLASS
  it('should login with problem_user', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('.form_input').first()
      .should('be.visible')
      .type('problem_user')

    cy.get('.form_input').eq(1)
      .should('be.visible')
      .type('secret_sauce')

    cy.get('.submit-button')
      .should('be.visible')
      .and('be.enabled')
      .click()

    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('be.visible').and('contain', 'Products')
  })


  // 4. PERFORMANCE GLITCH USER - ID
  it('should login with performance_glitch_user', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('#user-name')
      .should('be.visible')
      .type('performance_glitch_user')

    cy.get('#password')
      .should('be.visible')
      .type('secret_sauce')

    cy.get('#login-button')
      .should('be.visible')
      .and('be.enabled')
      .click()

    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('be.visible').and('contain', 'Products')
  })


  // 5. ERROR USER - DATA-TEST
  it('should login with error_user', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="username"]')
      .should('be.visible')
      .type('error_user')

    cy.get('[data-test="password"]')
      .should('be.visible')
      .type('secret_sauce')

    cy.get('[data-test="login-button"]')
      .should('be.visible')
      .and('be.enabled')
      .click()

    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('be.visible').and('contain', 'Products')
  })


  // 6. VISUAL USER - CLASS
  it('should login with visual_user', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('.form_input').first()
      .should('be.visible')
      .type('visual_user')

    cy.get('.form_input').eq(1)
      .should('be.visible')
      .type('secret_sauce')

    cy.get('.submit-button')
      .should('be.visible')
      .and('be.enabled')
      .click()

    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('be.visible').and('contain', 'Products')
  })

})
    