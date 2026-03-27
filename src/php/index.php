<?php
/**
 * ARQUIVO PRINCIPAL - PHP
 * Ponto de entrada da aplicação
 */

// Incluir configurações
require_once __DIR__ . '/config/database.php';

// Header JSON
header('Content-Type: application/json');

// Permitir CORS (se necessário)
// header('Access-Control-Allow-Origin: *');
// header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
// header('Access-Control-Allow-Headers: Content-Type');

// Roteamento básico
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Remover a parte da URL base
$path = str_replace('/src/php', '', $path);

// Rotas
switch ($path) {
    case '/':
        response(200, ['message' => 'Bem-vindo à API!']);
        break;
    
    case '/api/health':
        response(200, ['status' => 'ok']);
        break;
    
    default:
        response(404, ['error' => 'Rota não encontrada']);
        break;
}

/**
 * Função auxiliar para enviar resposta JSON
 */
function response($statusCode = 200, $data = []) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit;
}
?>
