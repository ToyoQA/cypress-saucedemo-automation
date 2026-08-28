  
 describe('POM FIXTURE 1',()=>{
    let el;
    beforeEach(()=>{
    cy.visit('https://www.saucedemo.com/')
    cy.title().should('equal','Swag Labs')
    cy.fixture('example').then((sel)=>{
        el=sel
    })
    })

   it ('standard user',()=>{
    cy.get(el.usernamefield).type(el.StandardUser)
    cy.get(el.passwordfield).type(el.password)
    cy.get(el.loginbutton).click()
 })
  it('LockedUser',()=>{
    cy.get(el.usernamefield).type(el.LockedUser)
    cy.get(el.passwordfield).type(el.password)
    cy.get(el.loginbutton).click()
  })
  it('problemUser',()=>{
    cy.get(el.usernamefield).type(el.problemUser)
    cy.get(el.passwordfield).type(el.password)
    cy.get(el.loginbutton).click()
  })
  it ('glitchUser',()=>{
    cy.get(el.usernamefield).type(el.glitchUser)
    cy.get(el.passwordfield).type(el.password)
    cy.get(el.loginbutton).click()
  })
  })
   