//only for children age above 12
// class SearchResultPage {

//     constructor(page) {
//         this.page = page;
//     }

//     async selectCheapestFlight() {

//         await this.page
//             .locator('input[value="cheapest"]')
//             .click();

//         await this.page
//             .locator('input[type="checkbox"][value="MEAL"]')
//             .click();
//     }

//     async clickBookButton() {
//         await this.page
//             .getByRole('button', { name: 'Book' })
//             .nth(0)
//             .click();
//     }
// }

// module.exports = SearchResultPage;










//for all test case that children age above 12 not running
// class SearchResultPage {

//     constructor(page) {
//         this.page = page;
//     }

//     async selectCheapestFlight() {

//         await this.page
//             .locator('input[value="cheapest"]')
//             .click();

//         await this.page
//             .locator('input[type="checkbox"][value="MEAL"]')
//             .click();
//     }

//     async clickBookButton() {

//         await this.page
//             .getByRole('button', { name: 'Book' })
//             .first()
//             .click();
//     }

// }

// module.exports = SearchResultPage;











//for all test case running merging updated code
class SearchResultPage {

    constructor(page) {
        this.page = page;
    }

    async selectCheapestFlight() {

        await this.page
            .locator('input[value="cheapest"]')
            .click();

        await this.page
            .locator('input[type="checkbox"][value="MEAL"]')
            .click();
    }

    async clickBookButton() {

        await this.page
            .getByRole('button', { name: 'Book' })
            .first()
            .click();
    }
}

module.exports = SearchResultPage;