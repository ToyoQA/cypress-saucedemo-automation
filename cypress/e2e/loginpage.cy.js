
import {selectors} from '../fixtures/Selector';
describe('ParaBank Login', () => {
beforeEach(() => {
    cy.visit('https://parabank.parasoft.com/parabank/');
  });
 it('should login with valid credentials', () => {
    cy.get(selectors.username).type('Toysy');
    cy.get(selectors.password).type('Moranugab1*');
    cy.get(selectors.loginButton).click();
  });

});