describe('User Login', () => {

    const clearForm = () => {
        cy.get('#username').clear()
        cy.get('#password').clear()
    }

    it('Login flow: visual, negative, and happy path', () => {
        //visit web
        cy.visit('https://the-internet.herokuapp.com/login')

        //visual
        cy.log('visual check: login form')
        cy.get('#username').should('be.visible')
        cy.get('#password').should('be.visible')

        cy.get('button[type="submit"]').should('be.visible')

        //negative
        cy.log('negative: username and password is empty')
        clearForm()
        cy.get('button[type="submit"]').click()
        cy.url().should('include', '/login')
        cy.contains('Your username is invalid!').should('be.visible')

        cy.log('negative: username is empty')
        clearForm()
        cy.get('#password').type('SuperSecretPassword!')
        cy.get('button[type="submit"]').click()
        cy.url().should('include', '/login')
        cy.contains('Your username is invalid!').should('be.visible')

        cy.log('negative: password is empty')
        clearForm()
        cy.get('#username').type('tomsmith')
        cy.get('button[type="submit"]').click()
        cy.url().should('include', '/login')
        cy.contains('Your password is invalid!').should('be.visible')

        cy.log('negative: username does not exist')
        clearForm()
        cy.login('bongbong', 'SuperSecretPassword!')
        cy.url().should('include', '/login')
        cy.contains('Your username is invalid!').should('be.visible')

        cy.log('negative: password is invalid')
        clearForm()
        cy.login('tomsmith', 'asalaja')
        cy.url().should('include', '/login')
        cy.contains('Your password is invalid!').should('be.visible')

        //happy path
        cy.log('happy path: valid credentials')
        clearForm()
        cy.login('tomsmith', 'SuperSecretPassword!')
        cy.url().should('include', '/secure')
        cy.contains('You logged into a secure area!').should('be.visible')

    })
})