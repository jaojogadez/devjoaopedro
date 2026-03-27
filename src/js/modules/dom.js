/**
 * MÓDULO DOM
 * Funções auxiliares para manipulação do DOM
 */

export function querySelector(selector) {
    return document.querySelector(selector);
}

export function querySelectorAll(selector) {
    return document.querySelectorAll(selector);
}

export function getElementById(id) {
    return document.getElementById(id);
}

export function addClass(element, className) {
    if (element) element.classList.add(className);
}

export function removeClass(element, className) {
    if (element) element.classList.remove(className);
}

export function toggleClass(element, className) {
    if (element) element.classList.toggle(className);
}

export function hasClass(element, className) {
    return element ? element.classList.contains(className) : false;
}

export function setAttribute(element, attr, value) {
    if (element) element.setAttribute(attr, value);
}

export function getAttribute(element, attr) {
    return element ? element.getAttribute(attr) : null;
}

export function setText(element, text) {
    if (element) element.textContent = text;
}

export function getText(element) {
    return element ? element.textContent : null;
}

export function setHTML(element, html) {
    if (element) element.innerHTML = html;
}

export function getHTML(element) {
    return element ? element.innerHTML : null;
}

export function on(element, event, callback) {
    if (element) element.addEventListener(event, callback);
}

export function off(element, event, callback) {
    if (element) element.removeEventListener(event, callback);
}

export function hide(element) {
    if (element) element.style.display = 'none';
}

export function show(element) {
    if (element) element.style.display = 'block';
}

export function isVisible(element) {
    return element ? element.style.display !== 'none' : false;
}

export function remove(element) {
    if (element) element.remove();
}

export function create(tag, attributes = {}, content = '') {
    const element = document.createElement(tag);
    
    Object.keys(attributes).forEach(key => {
        element.setAttribute(key, attributes[key]);
    });
    
    if (content) element.innerHTML = content;
    
    return element;
}
