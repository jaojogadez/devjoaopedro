<?php
/**
 * CONFIGURAÇÃO DO BANCO DE DADOS
 * Conexão e configurações do MySQL
 */

// Carregar variáveis de ambiente
if (file_exists(__DIR__ . '/../../.env')) {
    $env = parse_ini_file(__DIR__ . '/../../.env');
} else {
    $env = [
        'DB_HOST' => 'localhost',
        'DB_USER' => 'root',
        'DB_PASS' => '',
        'DB_NAME' => 'projeto_db',
        'DB_PORT' => 3306
    ];
}

// Criar variáveis de ambiente globais
define('DB_HOST', $env['DB_HOST'] ?? 'localhost');
define('DB_USER', $env['DB_USER'] ?? 'root');
define('DB_PASS', $env['DB_PASS'] ?? '');
define('DB_NAME', $env['DB_NAME'] ?? 'projeto_db');
define('DB_PORT', $env['DB_PORT'] ?? 3306);

/**
 * Classe de Conexão com Banco de Dados
 */
class Database {
    private static $instance = null;
    private $connection;
    
    private function __construct() {
        try {
            $this->connection = new mysqli(
                DB_HOST,
                DB_USER,
                DB_PASS,
                DB_NAME,
                DB_PORT
            );
            
            if ($this->connection->connect_error) {
                throw new Exception('Erro de conexão: ' . $this->connection->connect_error);
            }
            
            $this->connection->set_charset('utf8mb4');
        } catch (Exception $e) {
            die('Erro ao conectar ao banco de dados: ' . $e->getMessage());
        }
    }
    
    /**
     * Obter instância única da conexão (Singleton)
     */
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    /**
     * Obter conexão
     */
    public function getConnection() {
        return $this->connection;
    }
    
    /**
     * Executar query
     */
    public function query($sql) {
        return $this->connection->query($sql);
    }
    
    /**
     * Preparar statement
     */
    public function prepare($sql) {
        return $this->connection->prepare($sql);
    }
    
    /**
     * Obter último ID inserido
     */
    public function lastInsertId() {
        return $this->connection->insert_id;
    }
    
    /**
     * Escapar string
     */
    public function escape($data) {
        return $this->connection->real_escape_string($data);
    }
    
    /**
     * Fechar conexão
     */
    public function close() {
        if ($this->connection) {
            $this->connection->close();
        }
    }
}

// Obter instância da conexão
$db = Database::getInstance();
?>
