
//for all test case that children age above 12 not running
// class SeatSelectionPage {

//     constructor(page) {
//         this.page = page;
//     }

//     async selectSeat() {

//         await this.page
//             .locator('img[alt="w-auto seat-icon"]')
//             .first()
//             .click();
//     }

//     async selectSecondFlightSeat() {

//         await this.page
//             .getByText('BOM-MAA', { exact: true })
//             .click();

//         await this.page
//             .locator('img[alt="w-auto seat-icon"]')
//             .first()
//             .click();
//     }

//     async nextFlightButton() {

//         await this.page
//             .getByRole('button', { name: 'Next Flight' })
//             .click();
//     }
// }

// module.exports = SeatSelectionPage;




//for all test case running merging updated code

class SeatSelectionPage {

    constructor(page) {
        this.page = page;
    }

    async selectSeat() {

        await this.page
            .locator('img[alt="w-auto seat-icon"]')
            .first()
            .click();
    }

    async selectSecondFlightSeat() {

        await this.page
            .getByText('BOM-MAA', { exact: true })
            .click();

        await this.page
            .locator('img[alt="w-auto seat-icon"]')
            .first()
            .click();
    }

    async nextFlightButton() {

        // await this.page
        //     .getByRole('button', { name: 'Next Flight' })
        //     .click();
    } 
}

module.exports = SeatSelectionPage;