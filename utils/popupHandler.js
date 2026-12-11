class popupHandler {
    constructor(page) {
        this.page = page;
        
        

        this.offerPopup = page.locator('#wiz-iframe-intent');
        this.securePopup = page.locator(
            'div.container.card.light.lg.rounded-md'
        );
    }

    async HandleOfferPopup() {
        try {
            await this.offerPopup.waitFor({
                state: 'visible',
                timeout: 8000
            });

            await this.offerPopup
                .contentFrame()
                .getByRole('button', { name: '×' })
                .click();

            console.log('Offer popup closed');
        } catch {
            console.log('Offer popup not displayed');
        }
    }

    async HandleSecurePopup() {
         try {
            await this.securePopup.waitFor({
                state: 'visible',
                timeout: 10000
            });

            await this.securePopup
                .getByText('Always Secure', { exact: true })
                .click();

            console.log('Secure popup handled');
        } catch {
            console.log('Secure popup did not appear');
        }
    }
}

module.exports = { popupHandler };