/**
 * ARQUIVO PRINCIPAL - JAVASCRIPT
 * Importa e inicializa todos os módulos
 */

// Importar módulos
import * as DOM from './modules/dom.js';
import * as API from './modules/api.js';
import * as Utils from './modules/utils.js';

// Importar componentes
import Navbar from './components/navbar.js';
import Modal from './components/modal.js';
import Form from './components/form.js';
import Theme from './components/theme.js';
import FloatingMenu from './components/floating-menu.js';

/**
 * Inicializa a aplicação
 */
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Iniciando aplicação...');
    
    try {
        // Inicializar tema primeiro
        Theme.init();
        
        // Inicializar componentes
        Navbar.init();
        Modal.init();
        Form.init();
        FloatingMenu.init();
        
        // Realizar ações iniciais
        await loadInitialData();
        
        console.log('Aplicação iniciada com sucesso!');
    } catch (error) {
        console.error('Erro ao inicializar aplicação:', error);
    }
});

/**
 * Carrega dados iniciais
 */
async function loadInitialData() {
    // Exemplo: carregar dados da API
    // const data = await API.get('/api/data');
    // console.log('Dados carregados:', data);
}

// Exportar funções úteis para uso global
window.App = {
    DOM,
    API,
    Utils,
    Navbar,
    Modal,
    Form,
    Theme,
    FloatingMenu
};
