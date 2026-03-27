/**
 * COMPONENTE FLOATING MENU
 * Menu flutuante no canto inferior esquerdo
 */

import * as DOM from '../modules/dom.js';
import Theme from './theme.js';

class FloatingMenu {
    constructor() {
        this.menu = DOM.querySelector('.floating-menu');
        this.toggleBtn = DOM.querySelector('.floating-menu-toggle');
        this.itemsContainer = DOM.querySelector('.floating-menu-items');
        this.isOpen = false;
    }
    
    init() {
        console.log('FloatingMenu inicializado');
        
        if (!this.toggleBtn) {
            console.warn('Menu flutuante não encontrado no HTML');
            return;
        }
        
        this.attachEventListeners();
        this.updateThemeIcon();
    }
    
    /**
     * Anexar listeners de eventos
     */
    attachEventListeners() {
        // Toggle menu
        DOM.on(this.toggleBtn, 'click', () => this.toggle());
        
        // Fechar menu ao clicar em um item
        const items = DOM.querySelectorAll('.floating-menu-item');
        items.forEach(item => {
            DOM.on(item, 'click', (e) => {
                const action = item.getAttribute('data-action');
                this.handleMenuAction(action);
                this.close();
            });
        });
        
        // Fechar menu ao clicar fora
        DOM.on(document, 'click', (e) => {
            if (!e.target.closest('.floating-menu')) {
                this.close();
            }
        });
        
        // Fechar ao pressionar ESC
        DOM.on(document, 'keydown', (e) => {
            if (e.key === 'Escape') {
                this.close();
            }
        });
    }
    
    /**
     * Toggle do menu
     */
    toggle() {
        this.isOpen ? this.close() : this.open();
    }
    
    /**
     * Abrir menu
     */
    open() {
        DOM.addClass(this.itemsContainer, 'active');
        this.isOpen = true;
    }
    
    /**
     * Fechar menu
     */
    close() {
        DOM.removeClass(this.itemsContainer, 'active');
        this.isOpen = false;
    }
    
    /**
     * Manipular ações do menu
     */
    handleMenuAction(action) {
        switch (action) {
            case 'theme':
                const newTheme = Theme.toggle();
                this.updateThemeIcon();
                console.log('Tema alterado para:', newTheme);
                break;
            
            case 'top':
                window.scrollTo({ top: 0, behavior: 'smooth' });
                break;
            
            case 'feedback':
                console.log('Abrir formulário de feedback');
                // Implementar feedback modal
                break;
            
            case 'share':
                console.log('Compartilhar página');
                if (navigator.share) {
                    navigator.share({
                        title: document.title,
                        text: document.querySelector('p')?.textContent || '',
                        url: window.location.href
                    });
                }
                break;
            
            case 'settings':
                console.log('Abrir configurações');
                // Implementar modal de configurações
                break;
            
            default:
                console.log('Ação não definida:', action);
        }
    }
    
    /**
     * Atualizar ícone do tema
     */
    updateThemeIcon() {
        const themeItem = DOM.querySelector('[data-action="theme"] .material-icons');
        if (themeItem) {
            const icon = Theme.getThemeIcon();
            DOM.setText(themeItem, icon);
        }
    }
    
    /**
     * Adicionar novo item ao menu
     */
    addItem(label, icon, action) {
        const item = DOM.create('button', {
            class: 'floating-menu-item',
            'data-action': action
        }, `<span class="material-icons">${icon}</span> ${label}`);
        
        this.itemsContainer.appendChild(item);
        
        DOM.on(item, 'click', (e) => {
            this.handleMenuAction(action);
            this.close();
        });
    }
    
    /**
     * Remover item do menu
     */
    removeItem(action) {
        const item = DOM.querySelector(`[data-action="${action}"]`);
        if (item) {
            DOM.remove(item);
        }
    }
}

export default new FloatingMenu();
