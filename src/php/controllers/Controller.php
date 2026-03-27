<?php
/**
 * CLASSE BASE - CONTROLLER
 * Classe base para todos os controladores
 */

abstract class Controller {
    protected $model;
    
    public function __construct() {
        // Sobrescrever em classes filhas
    }
    
    /**
     * Enviar resposta JSON
     */
    protected function sendResponse($statusCode = 200, $data = []) {
        http_response_code($statusCode);
        header('Content-Type: application/json');
        echo json_encode($data);
        exit;
    }
    
    /**
     * Enviar erro
     */
    protected function sendError($statusCode = 400, $message = '') {
        $this->sendResponse($statusCode, ['error' => $message]);
    }
    
    /**
     * Obter dados JSON da requisição
     */
    protected function getJsonData() {
        return json_decode(file_get_contents('php://input'), true);
    }
    
    /**
     * Obter método HTTP
     */
    protected function getMethod() {
        return $_SERVER['REQUEST_METHOD'];
    }
    
    /**
     * Validar dados
     */
    protected function validate($data, $rules) {
        $errors = [];
        
        foreach ($rules as $field => $rule) {
            $value = $data[$field] ?? null;
            
            if (strpos($rule, 'required') !== false && empty($value)) {
                $errors[$field] = "O campo {$field} é obrigatório";
            }
        }
        
        return empty($errors) ? true : $errors;
    }
}
?>
