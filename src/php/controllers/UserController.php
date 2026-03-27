<?php
/**
 * CONTROLLER - User
 * Controlador para gerenciar usuários
 */

require_once __DIR__ . '/Controller.php';
require_once __DIR__ . '/../models/User.php';

class UserController extends Controller {
    private $userModel;
    
    public function __construct() {
        parent::__construct();
        $this->userModel = new User();
    }
    
    /**
     * Listar todos os usuários
     */
    public function index() {
        $users = $this->userModel->getAll();
        $this->sendResponse(200, ['data' => $users]);
    }
    
    /**
     * Obter usuário por ID
     */
    public function show($id) {
        $user = $this->userModel->getById($id);
        
        if (!$user) {
            $this->sendError(404, 'Usuário não encontrado');
        }
        
        $this->sendResponse(200, ['data' => $user]);
    }
    
    /**
     * Criar novo usuário
     */
    public function store() {
        $data = $this->getJsonData();
        
        $rules = [
            'name' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:6'
        ];
        
        $validation = $this->validate($data, $rules);
        if ($validation !== true) {
            $this->sendError(422, 'Dados inválidos: ' . json_encode($validation));
        }
        
        try {
            $id = $this->userModel->createUser($data);
            $user = $this->userModel->getById($id);
            
            $this->sendResponse(201, ['data' => $user]);
        } catch (Exception $e) {
            $this->sendError(400, $e->getMessage());
        }
    }
    
    /**
     * Atualizar usuário
     */
    public function update($id) {
        $data = $this->getJsonData();
        $user = $this->userModel->getById($id);
        
        if (!$user) {
            $this->sendError(404, 'Usuário não encontrado');
        }
        
        if ($this->userModel->update($id, $data)) {
            $user = $this->userModel->getById($id);
            $this->sendResponse(200, ['data' => $user]);
        } else {
            $this->sendError(500, 'Erro ao atualizar usuário');
        }
    }
    
    /**
     * Deletar usuário
     */
    public function delete($id) {
        $user = $this->userModel->getById($id);
        
        if (!$user) {
            $this->sendError(404, 'Usuário não encontrado');
        }
        
        if ($this->userModel->delete($id)) {
            $this->sendResponse(200, ['message' => 'Usuário deletado com sucesso']);
        } else {
            $this->sendError(500, 'Erro ao deletar usuário');
        }
    }
}
?>
