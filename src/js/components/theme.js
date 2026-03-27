/**
 * COMPONENTE THEME
 * Gerencia o modo escuro/claro e persiste a preferência
 */

const THEME_KEY = 'app-theme';
const THEME_DARK = 'dark';
const THEME_LIGHT = 'light';

class Theme {
    constructor() {
        this.currentTheme = this.getTheme();
    }
    
    init() {
        console.log('Theme inicializado');
        this.applyTheme();
    }
    
    /**
     * Obter tema armazenado ou detectar preferência do sistema
     */
    getTheme() {
        // Verificar localStorage
        const saved = localStorage.getItem(THEME_KEY);
        if (saved) {
            return saved;
        }
        
        // Detectar preferência do sistema
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return THEME_DARK;
        }
        
        return THEME_LIGHT;
    }
    
    /**
     * Aplicar tema ao documento
     */
    applyTheme() {
        const html = document.documentElement;
        
        if (this.currentTheme === THEME_DARK) {
            html.setAttribute('data-theme', THEME_DARK);
        } else {
            html.removeAttribute('data-theme');
        }
        
        localStorage.setItem(THEME_KEY, this.currentTheme);
    }
    
    /**
     * Toggle entre temas
     */
    toggle() {
        this.currentTheme = this.currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
        this.applyTheme();
        return this.currentTheme;
    }
    
    /**
     * Definir tema específico
     */
    setTheme(theme) {
        if (theme === THEME_DARK || theme === THEME_LIGHT) {
            this.currentTheme = theme;
            this.applyTheme();
        }
    }
    
    /**
     * Obter tema atual
     */
    getActiveTheme() {
        return this.currentTheme;
    }
    
    /**
     * Obter ícone do tema
     */
    getThemeIcon() {
        return this.currentTheme === THEME_DARK ? 'light_mode' : 'dark_mode';
    }
}

export default new Theme();
