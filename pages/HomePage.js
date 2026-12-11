
//only for children age above 12

// const { expect } = require('@playwright/test');

// class HomePage {

//     constructor(page) {
//         this.page = page;
//     }

//     async launchUrl() {
//         await this.page.goto('https://www.ixigo.com/', {
//             waitUntil: 'domcontentloaded'
//         });
//     }

//     async verifyHomePage() {
//         await expect(
//             this.page.getByText('Book International and Domestic Flights')
//         ).toBeVisible();
//     }

//     async selectCities(fromCity, toCity) {

//         await this.page.getByTestId('originId').click();

//         const fromInput = this.page.getByRole('textbox').first();
//         await fromInput.fill(fromCity);
//         await this.page.getByText(
//             'Bengaluru, Karnataka, India'
//         ).click();

//         const toInput = this.page.getByRole('textbox').first();
//         await toInput.fill(toCity);
//         await this.page.getByText(
//             'Chennai, Tamil Nadu, India'
//         ).click();
//     }

//     async selectDate() {
//         await this.page
//             .getByLabel('November 30, 2026')
//             .first()
//             .click();
//     }

//     async selectTraveller() {

//         const adults = this.page
//             .locator('div')
//             .filter({ hasText: 'Adults' });

//         await adults
//             .getByRole('button', { name: '1' })
//             .nth(0)
//             .click();

//         const children = this.page
//             .locator('div')
//             .filter({ hasText: 'Children' });

//         await children
//             .getByRole('button', { name: '1' })
//             .nth(1)
//             .click();

//         await this.page.getByText('Premium Economy').click();

//         await this.page
//             .getByRole('button', { name: 'Done' })
//             .click();
//     }
//     async searchFlight() {
//         await this.page
//             .getByRole('button', { name: 'Search' })
//             .click();
//     }
// }

// module.exports = HomePage;





























//for all test case that children age above 12 not running

// const { expect } = require('@playwright/test');

// class HomePage {

//     constructor(page) {
//         this.page = page;
//     }

//     async launchUrl() {

//         await this.page.goto('https://www.ixigo.com/', {
//             waitUntil: 'domcontentloaded'
//         });
//     }

//     async verifyHomePage() {

//         await expect(
//             this.page.getByText('Book International and Domestic Flights')
//         ).toBeVisible();
//     }

//     async selectCities(from, to) {

//         await this.page.getByTestId('originId').click();

//         await this.page.getByRole('textbox').first().fill(from);

//         await this.page.getByText('Bengaluru, Karnataka, India').click();

//         await this.page.getByRole('textbox').first().fill(to);

//         await this.page.getByText('Chennai, Tamil Nadu, India').click();
//     }

//     async selectDate() {

//         await this.page
//             .getByLabel('November 30, 2026')
//             .first()
//             .click();
//     }

//     // Adult Only
//     async selectTraveller() {

//         const adults = this.page
//             .locator('div')
//             .filter({ hasText: 'Adults' });

//         await adults
//             .getByRole('button', { name: '1' })
//             .nth(0)
//             .click();

//         await this.page
//             .getByText('Premium Economy')
//             .click();

//         await this.page
//             .getByRole('button', { name: 'Done' })
//             .click();
//     }

//     // Adult + Child
//     async selectTravellerWithChild() {

//         const adults = this.page
//             .locator('div')
//             .filter({ hasText: 'Adults' });

//         await adults
//             .getByRole('button', { name: '1' })
//             .nth(0)
//             .click();

//         const children = this.page
//             .locator('div')
//             .filter({ hasText: 'Children' });

//         await children
//             .getByRole('button', { name: '1' })
//             .nth(1)
//             .click();

//         await this.page
//             .getByText('Premium Economy')
//             .click();

//         await this.page
//             .getByRole('button', { name: 'Done' })
//             .click();
//     }

//     // Adult + Child + Infant
//     async selectTravellerWithChildAndInfant() {

//         const adults = this.page
//             .locator('div')
//             .filter({ hasText: 'Adults' });

//         await adults
//             .getByRole('button', { name: '1' })
//             .nth(0)
//             .click();

//         const children = this.page
//             .locator('div')
//             .filter({ hasText: 'Children' });

//         await children
//             .getByRole('button', { name: '1' })
//             .nth(1)
//             .click();

//         const infants = this.page
//             .locator('div')
//             .filter({ hasText: 'Infants' });

//         await infants
//             .getByRole('button', { name: '1' })
//             .nth(1)
//             .click();

//         await this.page
//             .getByText('Premium Economy')
//             .click();

//         await this.page
//             .getByRole('button', { name: 'Done' })
//             .click();
//     }

//     async searchFlight() {

//         await this.page
//             .getByRole('button', { name: 'Search' })
//             .click();
//     }
// }

// module.exports = HomePage;








//for all test case running merging updated code
const { expect } = require('@playwright/test');

class HomePage {

    constructor(page) {
        this.page = page;
    }

    async launchUrl() {
        await this.page.goto('https://www.ixigo.com/', {
            waitUntil: 'domcontentloaded'
        });
    }

    async verifyHomePage() {
        await expect(
            this.page.getByText('Book International and Domestic Flights')
        ).toBeVisible();
    }

    async selectCities(from, to) {

        await this.page.getByTestId('originId').click();

        await this.page.getByRole('textbox').first().fill(from);
        await this.page.getByText('Bengaluru, Karnataka, India').click();

        await this.page.getByRole('textbox').first().fill(to);
        await this.page.getByText('Chennai, Tamil Nadu, India').click();
    }

    async selectDate() {

        await this.page
            .getByLabel('December 29, 2026')
            .first()
            .click();
    }

    async selectTraveller() {

        const adults = this.page
            .locator('div')
            .filter({ hasText: 'Adults' });

        await adults
            .getByRole('button', { name: '1' })
            .nth(0)
            .click();

        await this.page
            .getByText('Premium Economy')
            .click();

        await this.page
            .getByRole('button', { name: 'Done' })
            .click();
    }

    async selectTravellerWithChild() {

        const adults = this.page
            .locator('div')
            .filter({ hasText: 'Adults' });

        await adults
            .getByRole('button', { name: '1' })
            .nth(0)
            .click();

        const children = this.page
            .locator('div')
            .filter({ hasText: 'Children' });

        await children
            .getByRole('button', { name: '1' })
            .nth(1)
            .click();

        await this.page
            .getByText('Premium Economy')
            .click();

        await this.page
            .getByRole('button', { name: 'Done' })
            .click();
    }

    async searchFlight() {

        await this.page
            .getByRole('button', { name: 'Search' })
            .click();
    }
}

module.exports = HomePage;