const { Core, Store, DOMEvents } = Global;

const STORE_KEY = 'tdlv-newsletter';

customElements.define('tdlv-newsletter-popup', class extends Core {  
    propTypes = {
        'display-delay': Number,
        'timeout': Number
    }

    elements = {
        'modal': 'modal-container',
        'emailInput': 'input[type="email"]',
        'ctaButton': '.cta-button'
    }

    render() {
        this._initPopup();
        this._initFormHandlers();
    }

    _initFormHandlers() {
        const emailInput = this.$('emailInput');
        const ctaButton = this.$('ctaButton');
        
        if (emailInput && ctaButton) {
            ctaButton.addEventListener('click', this._handleFormSubmission.bind(this));
            emailInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this._handleFormSubmission();
                }
            });
        }
    }

    _handleFormSubmission() {
        const emailInput = this.$('emailInput');
        const email = emailInput?.value?.trim();
        
        if (email && this._isValidEmail(email)) {
            // Here you would typically submit to your newsletter service
            console.log('Newsletter signup:', email);
            
            // Show success message or close popup
            this._showSuccessMessage();
        } else {
            this._showErrorMessage();
        }
    }

    _isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    _showSuccessMessage() {
        const ctaButton = this.$('ctaButton');
        if (ctaButton) {
            const originalText = ctaButton.textContent;
            ctaButton.textContent = 'SUCCESS!';
            ctaButton.style.background = '#10b981';
            
            setTimeout(() => {
                ctaButton.textContent = originalText;
                ctaButton.style.background = '#22d3ee';
                this.$('modal').dispatchEvent(DOMEvents.MODAL_CLOSE);
            }, 2000);
        }
    }

    _showErrorMessage() {
        const emailInput = this.$('emailInput');
        if (emailInput) {
            emailInput.style.border = '2px solid #ef4444';
            emailInput.placeholder = 'Please enter a valid email';
            
            setTimeout(() => {
                emailInput.style.border = 'none';
                emailInput.placeholder = 'Enter your email';
            }, 3000);
        }
    }

    _initPopup() {
        // In theme editor, always show popup for preview
        if (this._isInThemeEditor() || !this.wasViewed || this.timeoutOver) {
            this._showPopup();
        }
    }

    _isInThemeEditor() {
        // Check for various theme editor indicators
        return document.body.classList.contains('shopify-section-editor') ||
               document.body.classList.contains('shopify-preview-bar') ||
               window.Shopify && window.Shopify.designMode ||
               document.querySelector('.shopify-section-group-header') ||
               window.location.search.includes('preview_theme_id');
    }

    _showPopup() {
        // In theme editor, show immediately or with minimal delay
        const delay = this._isInThemeEditor() ? 100 : this.prop('display-delay');
        setTimeout(this._openModal.bind(this), delay);
    }

    _openModal() {
        this.$('modal').dispatchEvent(DOMEvents.MODAL_OPEN);
    }

    get timeoutOver() {
        return Date.now() >= (this.wasViewed + this.prop('timeout'));
    }

    get wasViewed() {
        return Store.get(STORE_KEY);
    }
      
    set wasViewed(value) {
        Store.set(STORE_KEY, value);
    }
});