if (!customElements.get('landing-finder')) {
  customElements.define(
    'landing-finder',
    class LandingFinder extends HTMLElement {
      connectedCallback() {
        this.form = this.querySelector('form');
        this.query = this.querySelector('[data-finder-query]');
        this.fields = [...this.querySelectorAll('[data-finder-field]')];
        if (!this.form || !this.query) return;

        this.fields.forEach((field) => field.removeAttribute('name'));
        this.query.disabled = false;
        this.form.addEventListener('submit', (event) => this.onSubmit(event));
      }

      onSubmit(event) {
        const terms = this.fields.map((field) => field.value.trim()).filter(Boolean);
        if (!terms.length) {
          event.preventDefault();
          this.fields[0]?.focus();
          return;
        }
        this.query.value = terms.join(' ');
      }
    }
  );
}
