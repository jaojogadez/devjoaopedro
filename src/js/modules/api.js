/**
 * MÓDULO API
 * Funções para comunicação com o backend
 */

const API_BASE_URL = '/api';

/**
 * Realiza uma requisição GET
 */
export async function get(endpoint) {
    return request('GET', endpoint);
}

/**
 * Realiza uma requisição POST
 */
export async function post(endpoint, data = {}) {
    return request('POST', endpoint, data);
}

/**
 * Realiza uma requisição PUT
 */
export async function put(endpoint, data = {}) {
    return request('PUT', endpoint, data);
}

/**
 * Realiza uma requisição DELETE
 */
export async function del(endpoint) {
    return request('DELETE', endpoint);
}

/**
 * Realiza uma requisição genérica
 */
async function request(method, endpoint, data = null) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    };
    
    if (data && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Erro na requisição:', error);
        throw error;
    }
}
