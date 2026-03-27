/**
 * COMPONENTE NAVBAR
 * Componente de navegação com suporte responsivo e scroll hide
 */

import * as DOM from '../modules/dom.js';

class Navbar {
    constructor() {
        this.navbarElement = DOM.querySelector('nav.navbar');
        this.toggleBtn = DOM.querySelector('.navbar-toggle');
        this.menu = DOM.querySelector('#navbarMenu');
        this.navbarLinks = DOM.querySelectorAll('.navbar-link');
        
        // Variáveis para scroll hide
        this.lastScrollTop = 0;
        this.isHidden = false;
        this.scrollThreshold = 50; // Mínimo de pixels para disparar o efeito
    }
    
    init() {
        console.log('Navbar inicializado');
        this.attachEventListeners();
        this.setupScrollSpy();
        this.setupScrollHide();
    }
    
    /**
     * Anexar listeners de eventos
     */
    attachEventListeners() {
        // Toggle menu mobile
        if (this.toggleBtn) {
            DOM.on(this.toggleBtn, 'click', () => this.toggleMenu());
        }
        
        // Fechar menu ao clicar em um link
        this.navbarLinks.forEach(link => {
            DOM.on(link, 'click', () => this.closeMenu());
        });
        
        // Fechar menu ao clicar fora
        DOM.on(document, 'click', (e) => {
            if (!e.target.closest('nav.navbar')) {
                this.closeMenu();
            }
        });
    }
    
    /**
     * Setup do scroll hide effect
     */
    setupScrollHide() {
        DOM.on(window, 'scroll', () => this.handleScroll());
    }
    
    /**
     * Manipular evento de scroll
     */
    handleScroll() {
        const currentScroll = window.scrollY || document.documentElement.scrollTop;
        
        // Se rolou para baixo mais que o threshold
        if (currentScroll > this.lastScrollTop + this.scrollThreshold && !this.isHidden) {
            this.hide();
        } 
        // Se rolou para cima mais que o threshold
        else if (currentScroll < this.lastScrollTop - this.scrollThreshold && this.isHidden) {
            this.show();
        }
        
        this.lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    }
    
    /**
     * Esconder navbar
     */
    hide() {
        DOM.removeClass(this.navbarElement, 'visible');
        DOM.addClass(this.navbarElement, 'hidden');
        this.isHidden = true;
    }
    
    /**
     * Mostrar navbar
     */
    show() {
        DOM.removeClass(this.navbarElement, 'hidden');
        DOM.addClass(this.navbarElement, 'visible');
        this.isHidden = false;
    }
    
    /**
     * Toggle do menu mobile
     */
    toggleMenu() {
        if (this.menu) {
            DOM.toggleClass(this.menu, 'active');
        }
    }
    
    /**
     * Fechar menu mobile
     */
    closeMenu() {
        if (this.menu) {
            DOM.removeClass(this.menu, 'active');
        }
    }
    
    /**
     * Abrir menu mobile
     */
    openMenu() {
        if (this.menu) {
            DOM.addClass(this.menu, 'active');
        }
    }
    
    /**
     * Destacar link ativo baseado na URL
     */
    setupScrollSpy() {
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section[id]');
            
            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                
                if (rect.top <= 100 && rect.bottom >= 100) {
                    const id = section.getAttribute('id');
                    
                    this.navbarLinks.forEach(link => {
                        DOM.removeClass(link, 'active');
                    });
                    
                    const activeLink = DOM.querySelector(`a[href="#${id}"]`);
                    if (activeLink) {
                        DOM.addClass(activeLink, 'active');
                    }
                }
            });
        });
    }
    
    /**
     * Define o link ativo manualmente
     */
    setActiveLink(selector) {
        this.navbarLinks.forEach(link => {
            DOM.removeClass(link, 'active');
        });
        
        const activeLink = DOM.querySelector(selector);
        if (activeLink) {
            DOM.addClass(activeLink, 'active');
        }
    }
    
    /**
     * Renderiza a navbar dinamicamente
     */
    render(menuItems = []) {
        if (menuItems.length === 0) {
            return; // Usar HTML estático
        }
        
        let navHTML = '';
        menuItems.forEach(item => {
            navHTML += `<li><a href="${item.href}" class="navbar-link"><span class="material-icons navbar-icon">${item.icon}</span>${item.label}</a></li>`;
        });
        
        DOM.setHTML(this.menu, navHTML);
    }
    
    /**
     * Configurar threshold do scroll
     */
    setScrollThreshold(pixels) {
        this.scrollThreshold = pixels;
    }
}

export default new Navbar();
