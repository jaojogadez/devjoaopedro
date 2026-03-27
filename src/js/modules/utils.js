/**
 * MÓDULO UTILS
 * Funções utilitárias gerais
 */

export function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

export function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

export function formatDate(date) {
    return new Date(date).toLocaleDateString('pt-BR');
}

export function formatTime(date) {
    return new Date(date).toLocaleTimeString('pt-BR');
}

export function formatDateTime(date) {
    return new Date(date).toLocaleString('pt-BR');
}

export function formatCurrency(value, currency = 'BRL') {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: currency
    }).format(value);
}

export function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

export function validateURL(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

export function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

export function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

export function isEmpty(value) {
    return value === null || value === undefined || value === '';
}

export function isObject(obj) {
    return obj !== null && typeof obj === 'object' && !Array.isArray(obj);
}

export function isArray(arr) {
    return Array.isArray(arr);
}

export function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

export function truncateText(text, length = 100) {
    return text.length > length ? text.substring(0, length) + '...' : text;
}
