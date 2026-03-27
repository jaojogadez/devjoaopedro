/**
 * COMPONENTE FORM
 * Componente de formulário
 */

import * as DOM from '../modules/dom.js';

class Form {
    constructor() {
        this.forms = new Map();
    }
    
    init() {
        console.log('Form inicializado');
        this.attachFormListeners();
    }
    
    attachFormListeners() {
        const forms = DOM.querySelectorAll('form');
        
        forms.forEach(form => {
            DOM.on(form, 'submit', (e) => {
                e.preventDefault();
                this.handleSubmit(form);
            });
        });
    }
    
    handleSubmit(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        console.log('Dados do formulário:', data);
        // Implementar lógica de envio
    }
    
    validate(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });
        
        return isValid;
    }
    
    reset(formId) {
        const form = DOM.getElementById(formId);
        if (form) form.reset();
    }
    
    getFormData(formId) {
        const form = DOM.getElementById(formId);
        if (form) {
            const formData = new FormData(form);
            return Object.fromEntries(formData.entries());
        }
        return null;
    }
}

export default new Form();
