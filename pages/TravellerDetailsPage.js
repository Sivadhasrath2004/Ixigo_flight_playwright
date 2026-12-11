//only for children age above 12

// const { expect } = require('@playwright/test');

// class TravellerDetailsPage {

//     constructor(page) {
//         this.page = page;
//     }

//     async selectTraveller() {

//         await this.page
//             .getByRole('radio', {
//                 name: 'Assured Most Popular Free'
//             })
//             .click();

//         await this.page
//             .locator('input[type="checkbox"]')
//             .nth(2)
//             .click();

//         await this.page
//             .getByRole('button', { name: 'Confirm' })
//             .click();

//         await this.page
//             .getByRole('button', { name: 'Continue' })
//             .click();
//     }

//     async fillContactDetails(
//         pincode,
//         address,
//         email
//     ) {

//         await this.page
//             .locator('//label[text()="Pincode"]/following-sibling::input')
//             .fill(pincode);

//         await this.page
//             .locator("//label[text()='Address']/following-sibling::input")
//             .fill(address);

//         await this.page
//             .locator('//label[text()="Email"]/following-sibling::input')
//             .fill(email);
//     }

//     async fillChildDetails() {

//         await this.page
//             .getByRole('textbox')
//             .nth(1)
//             .click();

//         await this.page
//             .getByText('Mstr', { exact: true })
//             .click();

//         await this.page
//             .getByRole('textbox')
//             .nth(2)
//             .fill('Viki');

//         await this.page
//             .getByRole('textbox')
//             .nth(3)
//             .fill('P');

//         await this.page
//             .getByRole('textbox', {
//                 name: 'DD/MM/YYYY'
//             })
//             .fill('23/11/2006');
//     }

//     async clickContinue() {
//         await this.page
//             .getByRole('button', { name: 'Continue' })
//             .click();
//     }

//     async verifyChildAgeValidation() {

//         await expect(
//             this.page.getByText(
//                 'Age of the child should be 2-12 years on the date of travel'
//             )
//         ).toBeVisible();

//         const isVisible = await this.page
//             .getByText(
//                 'Age of the child should be 2-12 years on the date of travel'
//             )
//             .isVisible();

//         console.log(isVisible);

//         if (isVisible) {

//             await this.page.screenshot({
//                 path: 'screenshots/ChildAgeValidation.png',
//                 fullPage: true
//             });
//         }

//         expect(isVisible).toBeTruthy();
//     }
// }

// module.exports = TravellerDetailsPage;


















//for all test case that children age above 12 not running

// const { expect } = require('@playwright/test');

// class TravellerDetailsPage {

//     constructor(page) {
//         this.page = page;
//     }

//     // Select saved traveller
//     async selectTraveller() {

//         await this.page
//             .locator('input[type="checkbox"]')
//             .nth(2)
//             .click();

//         await this.page
//             .getByRole('button', { name: 'Confirm' })
//             .click();
//     }

//     // Assured
//     async selectAssured() {

//         await this.page
//             .getByRole('radio', {
//                 name: 'Assured Most Popular Free'
//             })
//             .click();
//     }

//     // Contact Details
//     async fillContactDetails(pin, address, email) {

//         await this.page
//             .locator('//label[text()="Pincode"]/following-sibling::input')
//             .fill(pin);

//         await this.page
//             .locator("//label[text()='Address']/following-sibling::input")
//             .fill(address);

//         await this.page
//             .locator('//label[text()="Email"]/following-sibling::input')
//             .fill(email);
//     }

//     // Continue
//     async clickContinue() {

//         await this.page
//             .getByRole('button', { name: 'Continue' })
//             .click();
//     }

//     // Invalid Email Validation
//     async verifyInvalidEmail() {

//         await expect(
//             this.page.getByText(/valid email/i)
//         ).toBeVisible();

//         await this.page.screenshot({
//             path: 'screenshots/InvalidEmailError.png',
//             fullPage: true
//         });
//     }

//     // Invalid Pincode Validation
//     async verifyInvalidPincode() {

//         await expect(
//             this.page.getByText(/pincode/i)
//         ).toBeVisible();

//         await this.page.screenshot({
//             path: 'screenshots/InvalidPincodeError.png',
//             fullPage: true
//         });
//     }

//     // Child Details
//     async enterChildDetails() {

//         // Open Child Title dropdown
//         await this.page.locator('input[readonly]').nth(1).click();

//         // Select Mstr
//         await this.page.getByText('Mstr', { exact: true }).click();

//         // First Name
//         await this.page.getByRole('textbox').nth(2).fill('Viki');

//         // Last Name
//         await this.page.getByRole('textbox').nth(3).fill('D');
//     }

//     // Invalid Child DOB (>12 Years)
//     async enterInvalidChildDOB() {

//         await this.page
//             .getByRole('textbox', {
//                 name: 'DD/MM/YYYY'
//             })
//             .fill('23/11/2010');
//     }

//     // Child Age Validation
//     async verifyChildAgeValidation() {

//         await expect(
//             this.page.getByText(
//                 'Age of the child should be 2-12 years on the date of travel'
//             )
//         ).toBeVisible();

//         const isVisible = await this.page
//             .getByText(
//                 'Age of the child should be 2-12 years on the date of travel'
//             )
//             .isVisible();

//         console.log('Child Age Validation:', isVisible);

//         if (isVisible) {

//             await this.page.screenshot({
//                 path: 'screenshots/ChildAgeValidation.png',
//                 fullPage: true
//             });
//         }

//         expect(isVisible).toBeTruthy();
//     }
// }

// module.exports = TravellerDetailsPage;


















//for all test case running merging updated code
const { expect } = require('@playwright/test');

class TravellerDetailsPage {

    constructor(page) {
        this.page = page;
    }

    async selectTraveller() {

        await this.page
            .locator('input[type="checkbox"]')
            .nth(2)
            .click();

        await this.page
            .getByRole('button', { name: 'Confirm' })
            .click();
    }

    async selectAssured() {

        await this.page
            .getByRole('radio', {
                name: 'Assured Most Popular Free'
            })
            .click();
    }

    async fillContactDetails(pin, address, email) {

        await this.page
            .locator('//label[text()="Pincode"]/following-sibling::input')
            .fill(pin);

        await this.page
            .locator("//label[text()='Address']/following-sibling::input")
            .fill(address);

        await this.page
            .locator('//label[text()="Email"]/following-sibling::input')
            .fill(email);
    }

    async clickContinue() {

        await this.page
            .getByRole('button', { name: 'Continue' })
            .click();
    }

    async verifyInvalidEmail() {

        await expect(
            this.page.getByText(/valid email/i)
        ).toBeVisible();

        await this.page.screenshot({
            path: 'screenshots/InvalidEmailError.png',
            fullPage: true
        });
    }

    async verifyInvalidPincode() {

        await expect(
            this.page.getByText(/pincode/i)
        ).toBeVisible();

        await this.page.screenshot({
            path: 'screenshots/InvalidPincodeError.png',
            fullPage: true
        });
    }

    async enterChildDetails() {
        //await this.page.locator('input[readonly]').nth(1).click();
        await this.page
            .getByRole('textbox')
            .nth(1)
            .click();

        await this.page
            .getByText('Mstr', { exact: true })
            .click();

        await this.page
            .getByRole('textbox')
            .nth(2)
            .fill('Viki');

        await this.page
            .getByRole('textbox')
            .nth(3)
            .fill('P');
    }

    async enterInvalidChildDOB() {

        await this.page
            .getByRole('textbox', {
                name: 'DD/MM/YYYY'
            })
            .fill('23/11/2006');
    }

    async verifyChildAgeValidation() {

        await expect(
            this.page.getByText(
                'Age of the child should be 2-12 years on the date of travel'
            )
        ).toBeVisible();

        const isVisible = await this.page
            .getByText(
                'Age of the child should be 2-12 years on the date of travel'
            )
            .isVisible();

        if (isVisible) {

            await this.page.screenshot({
                path: 'screenshots/ChildAgeValidation.png',
                fullPage: true
            });
        }

        expect(isVisible).toBeTruthy();
    }
}

module.exports = TravellerDetailsPage;
 