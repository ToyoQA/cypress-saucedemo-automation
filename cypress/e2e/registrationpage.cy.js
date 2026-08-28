import{selectors} from '../fixtures/Selector'
describe('ParaBank Registration',()=>{
    beforeEach(()=>{
    cy.visit('https://parabank.parasoft.com/parabank/lookup.htm')
    it('should register a new user', () => {
    cy.get(selectors.firstName).type('Oluwateysi');
cy.get(selectors.lastName).type('Emmanuella');
cy.get(selectors.address).type('57 Alebiowu Street');
cy.get(selectors.city).type('Okokomaiko');
cy.get(selectors.state).type('Lagos');
cy.get(selectors.zipCode).type('102113');
cy.get(selectors.phoneNumber).type('08123205111');
cy.get(selectors.ssn).type('123456789');
cy.get(selectors.registerUsername).type('Toysy');
cy.get(selectors.registerPassword).type('Moranugba1');
cy.get(selectors.confirmPassword).type('Moranugba1');

cy.get(selectors.registerButton).click();
    })
    })
    })