<?php
/**
 * FUNÇÕES AUXILIARES
 * Funções utilitárias gerais
 */

/**
 * Log de erro
 */
function logError($message, $context = []) {
    $logDir = __DIR__ . '/../../logs';
    
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }
    
    $logFile = $logDir . '/error.log';
    $date = date('Y-m-d H:i:s');
    $contextStr = !empty($context) ? ' ' . json_encode($context) : '';
    
    file_put_contents($logFile, "[{$date}] {$message}{$contextStr}\n", FILE_APPEND);
}

/**
 * Validar email
 */
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * Validar URL
 */
function validateURL($url) {
    return filter_var($url, FILTER_VALIDATE_URL) !== false;
}

/**
 * Enviar email (exemplo com mail())
 */
function sendEmail($to, $subject, $message) {
    $headers = "Content-Type: text/html; charset=UTF-8\r\n";
    return mail($to, $subject, $message, $headers);
}

/**
 * Gerar UUID
 */
function generateUUID() {
    return sprintf(
        '%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
        mt_rand(0, 0xffff), mt_rand(0, 0xffff),
        mt_rand(0, 0xffff),
        mt_rand(0, 0x0fff) | 0x4000,
        mt_rand(0, 0x3fff) | 0x8000,
        mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
    );
}

/**
 * Formatar data
 */
function formatDate($date, $format = 'd/m/Y') {
    return date($format, strtotime($date));
}

/**
 * Formatar moeda
 */
function formatCurrency($value, $currency = 'BRL') {
    return number_format($value, 2, ',', '.');
}

/**
 * Ler arquivo JSON
 */
function readJSON($filePath) {
    if (!file_exists($filePath)) {
        return null;
    }
    
    return json_decode(file_get_contents($filePath), true);
}

/**
 * Escrever arquivo JSON
 */
function writeJSON($filePath, $data) {
    $dir = dirname($filePath);
    
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
    
    return file_put_contents($filePath, json_encode($data, JSON_PRETTY_PRINT));
}

/**
 * Sanitizar entrada
 */
function sanitize($input) {
    return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
}

/**
 * Obter IP do cliente
 */
function getClientIP() {
    if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
        return $_SERVER['HTTP_CLIENT_IP'];
    } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        return explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0];
    }
    return $_SERVER['REMOTE_ADDR'] ?? '';
}
?>
