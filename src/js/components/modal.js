/**
 * COMPONENTE MODAL
 * Componente de modal/diálogo
 */

import * as DOM from '../modules/dom.js';

class Modal {
    constructor() {
        this.modals = new Map();
    }
    
    init() {
        console.log('Modal inicializado');
    }
    
    create(id, content) {
        const modal = {
            id,
            content,
            isOpen: false
        };
        
        this.modals.set(id, modal);
        return modal;
    }
    
    open(id) {
        const modal = this.modals.get(id);
        if (modal) {
            modal.isOpen = true;
            console.log(`Modal ${id} aberto`);
        }
    }
    
    close(id) {
        const modal = this.modals.get(id);
        if (modal) {
            modal.isOpen = false;
            console.log(`Modal ${id} fechado`);
        }
    }
    
    remove(id) {
        this.modals.delete(id);
    }
}

export default new Modal();
